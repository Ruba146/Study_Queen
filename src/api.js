const TOKEN_KEY='study-queen-token';
export const getToken=()=>localStorage.getItem(TOKEN_KEY);
export async function api(path,{method='GET',body,auth=true}={}){const headers={'Content-Type':'application/json'};if(auth&&getToken())headers.Authorization='Bearer '+getToken();let response;try{response=await fetch('/api'+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body)})}catch{throw new Error('The Study Queen server is not running. Start it with npm run dev:all.')}let result={};try{result=await response.json()}catch{}if(!response.ok)throw new Error(result.error||'Request failed.');return result}
export const saveToken=token=>localStorage.setItem(TOKEN_KEY,token);
export const clearToken=()=>localStorage.removeItem(TOKEN_KEY);
