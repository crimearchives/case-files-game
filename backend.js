// Solo save adapter: no network, accounts, rooms or Firebase.
const KEY='cf.solo.v05.save';
const CODE='solo';
let callback=null;
const read=()=>JSON.parse(localStorage.getItem(KEY)||'null');
const save=r=>{localStorage.setItem(KEY,JSON.stringify(r));callback?.(r);};
export async function init(){return {uid:'solo',mode:'solo'};}
export function hasSave(){return !!read();}
export async function create(name){save({episode:'cf01',host:{name:name||'Detective'},created:Date.now(),step:0,final:{revision:0}});return CODE;}
export async function resume(){if(!read())throw Error('No saved game');return CODE;}
export function watch(code,cb){callback=cb;cb(read());}
export function unwatch(){callback=null;}
export async function write(code,path,value){const r=read();if(!r)throw Error('No saved game');let p=r;const parts=path.split('/');for(const k of parts.slice(0,-1))p=p[k]??={};p[parts.at(-1)]=value;save(r);}
export async function transaction(code,path,mutate){const r=read();if(!r)throw Error('No saved game');let p=r;const parts=path.split('/');for(const k of parts.slice(0,-1))p=p[k]??={};const k=parts.at(-1),v=mutate(p[k]??null);if(v===undefined)return {committed:false};p[k]=v;save(r);return {committed:true};}
// Encoded to avoid accidental reading. Not a security boundary in a client-only game.
const sealed="eyJzdXNwZWN0cyI6WyJzMSJdLCJtb3RpdmUiOiJtMSIsInJlcXVpcmVkIjpbImUwOSIsImUxNiIsImUxOCJdLCJ0aW1lbGluZSI6WyJ0MSIsInQyIiwidDMiLCJ0NCJdLCJleHBsYW5hdGlvbiI6WyJGYXJpZCBiZXJ0YW5nZ3VuZ2phd2FiLiBSZWtvZCBrYWQgZGFuIENDVFYgeWFuZyBkaXNlbGFyYXNrYW4gbWVsZXRha2thbm55YSBkaSBhcmtpYiBwYWRhIG1hc2Ega2VqYWRpYW4sIGRlbmdhbiBrZXRlcmFuZ2FuIHBlbmdhd2FsIGRhbiBha3NlcyB0dW5nZ2FsIG1lbmd1a3Voa2FuIGthaXRhbi4gUGVueWF0YSBiYW5rIGRhbiBhdWRpdCBtZW1idWt0aWthbiBtb3RpZiBtZW51dHVwIHBlbnllbGV3ZW5nYW4uIENldGFrYW4gTWF5YSBpYWxhaCBrZXNhbiBkYXJpcGFkYSBzZXNpIG1pbnVtIHRlaCBzZWJlbHVtbnlhOyByZWtvZCBwZXJqYWxhbmFuLCBob3RlbCBkYW4gcGFuZ2dpbGFuIHNlcnZpcyBtZW5vbGFrIGFsaWJpIGFsdGVybmF0aWYgeWFuZyBtZW5jdXJpZ2FrYW4uIEtyb25vbG9naTogMjA6MjggbWVzZWosIDIwOjUxIG1hc3VrLCBpbnNpZGVuIGRhbGFtIGphbmdrYSBtYXNhIGFuZ2dhcmFuLCAyMTowNCBrZWx1YXIsIDIxOjIwIG1hbmdzYSBkaXRlbXVpLiBJbmkgcGVueWVsZXNhaWFuIGZpa3N5ZW4sIGJ1a2FuIHN0YW5kYXJkIHBlbWJ1a3RpYW4gbWFoa2FtYWggc2ViZW5hci4iLCJGYXJpZCBpcyByZXNwb25zaWJsZS4gVGhlIGFjY2VzcyBsb2cgYW5kIGNvcnJlY3RlZCBDQ1RWIHBsYWNlIGhpbSBhdCB0aGUgYXJjaGl2ZSBkdXJpbmcgdGhlIGluY2lkZW50LCBjb3Jyb2JvcmF0ZWQgYnkgdGhlIGd1YXJkIGFuZCBzaW5nbGUgYWNjZXNzIGNvcnJpZG9yLiBUaGUgYmFuayBzdGF0ZW1lbnQgYW5kIGF1ZGl0IGVzdGFibGlzaCBoaXMgbW90aXZlIHRvIGNvbmNlYWwgZnJhdWQuIE1heWHigJlzIHByaW50IGlzIGZyb20gdGhlIGVhcmxpZXIgdGVhIG1lZXRpbmc7IHRyYXZlbCwgaG90ZWwgYW5kIHNlcnZpY2UtY2FsbCByZWNvcmRzIGVsaW1pbmF0ZSB0aGUgb3RoZXIgc3VzcGljaW91cyBhbHRlcm5hdGl2ZXMuIFRpbWVsaW5lOiAyMDoyOCBtZXNzYWdlLCAyMDo1MSBlbnRyeSwgaW5jaWRlbnQgd2l0aGluIGVzdGltYXRlZCB3aW5kb3csIDIxOjA0IGV4aXQsIDIxOjIwIGRpc2NvdmVyeS4gVGhpcyBpcyBhIGZpY3Rpb25hbCByZXNvbHV0aW9uLCBub3QgYSByZWFsLXdvcmxkIGxlZ2FsIHN0YW5kYXJkLiJdfQ==";
export async function getSolution(){if(!read()?.final?.locked)throw Error('Verdict not submitted');return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(sealed),c=>c.charCodeAt(0))));}
