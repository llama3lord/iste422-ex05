//const proxyBase = "https://solace.ist.rit.edu/~dsbics/proxy/https://ischool.gccis.rit.edu/api/";

const proxyBase = "https://people.rit.edu/~dsbics/proxy/https://ischool.gccis.rit.edu/api/";

//endpoint to be something like 'about/' or 'degeres'...
async function getData(endpoint) {
    const result = await fetch(`${proxyBase}${endpoint}`);
    //const result = await fetch(proxyBase + "" + endpoint);
    //above is equivalent to fetch(proxyBase + "" + endpoint);
    console.log(result);
    return await result.json();
}
export default getData;