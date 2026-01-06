let siteName = document.querySelector('#siteName');
let siteUrl = document.querySelector('#siteUrl');
let addBtn = document.querySelector('#addBtn');
addBtn.addEventListener("click",function(){
  addSite()
})
let siteContainer=[];
if (localStorage.getItem('siteDetails')!==null){
 siteContainer= JSON.parse(localStorage.getItem('siteDetails'))
}
function addSite(){
  if( 
    validateForm(siteName)&&
    validateForm(siteUrl)
  ){
       let sites = {
        name : siteName.value ,
        url: siteUrl.value
    }
siteContainer.push(sites);
localStorage.setItem('siteDetails',JSON.stringify(siteContainer))
display()
clearForm()
  }else{
    Swal.fire({
  icon: "error",
  title: "Site Name or Url is not valid, Please follow the rules below",
  text: "Site name must contain at least 3 characters &  Site URL must be a valid one"
});
  }

}

function clearForm(){
    siteName.value=null;
    siteUrl.value=null;
    siteName.classList.remove('is-valid');
    siteUrl.classList.remove('is-valid');
}

function validateForm(siteElement){
let regex={
    siteName: /\w/,
    siteUrl: /https?:\/\/(?:www\.)?[^\s/$.?#].[^\s]*/gi
}
if (regex[siteElement.id].test(siteElement.value)){
    siteElement.classList.remove('is-invalid')
    siteElement.classList.add('is-valid')
    return true;
}
else{
       siteElement.classList.remove('is-valid')
       siteElement.classList.add('is-invalid')
    
    return false;
}
}
function display(){
    let cartona = "";
    for (let i=0 ; i<siteContainer.length ; i++){
        cartona+=`
        <tr>
        <td>${i + 1}</td>
        <td>${siteContainer[i].name}</td>
       
           <td>
  <a class="btn px-4 button-visit text-light text-decoration-none" 
     href="${siteContainer[i].url}" target="_blank">
     <i class="fa-regular fa-eye"></i> Visit
  </a>
</td>
        <td><button class="btn btn-danger px-4" onclick='deleteSite(${i})'>
        <i class="fa-regular fa-trash-can"></i>
        Delete</button></td>
        
        </tr>
        `
    }
    document.getElementById('addRow').innerHTML=cartona;
    localStorage.setItem('siteDetails',JSON.stringify(siteContainer))
}
display()




function deleteSite(deletedIndex){
Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    siteContainer.splice(deletedIndex,1)
    display()
    localStorage.setItem('siteDetails',JSON.stringify(siteContainer))
  }
}); 
}
