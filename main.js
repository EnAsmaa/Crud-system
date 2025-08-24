let productNameInput=document.getElementById("productName");
let productPriceInput=document.getElementById("productPrice");
let productCategoryInput=document.getElementById("productCategory");
let productDescInput=document.getElementById("productDesc");
let productImageInput=document.getElementById("productImage");
let buttonAddProduct=document.querySelector("#addBtn");
let buttonUpdate=document.querySelector("#updateBtn");
let searchInput=document.getElementById('search');

// Condition check if there are products in the localstorage 
let productContainer=[];
if(localStorage.getItem("products") != null)
{
    productContainer=JSON.parse(localStorage.getItem("products"));
    // display the Products which are in a localstorage
    displayProducts(productContainer);
}
// Add Function
function addProduct()
{

    let product={
        code:productNameInput.value,
        price:productPriceInput.value,
        category:productCategoryInput.value,
        desc:productDescInput.value,
        image:`/images/${productImageInput.files[0]?.name}`
    }
    productContainer.push(product);
    localStorage.setItem("products",JSON.stringify(productContainer));
}
// Display Function
function displayProducts(list)
{
    let cartoona=``;

    for(let i=0;i<list.length;i++)
    {
        cartoona+=`
        <div class="col-lg-3 col-sm-6 my-3">
        <div class="item">
            <img src="${list[i].image}" alt="image" class="w-100">
            <h2 class="text-center"> ${list[i].code}</h2>
            <h5>Category : ${list[i].category}</h5>
            <h5>Price : ${list[i].price} </h5>
            <h5>Description :  ${list[i].desc}</h5>
            <button  onclick="setFormData(${i});" class="btn btn-outline-warning w-100 mt-3 btn-lg">Update <i class="fas fa-pen"></i></button>
            <button  onclick="deleteProduct(${i});" class="btn btn-outline-danger w-100 mt-3 btn-lg">Delete <i class="fas fa-trash-alt"></i></button>
        </div>
        </div>
        `
    }
    document.getElementById('rowData').innerHTML=cartoona;
}
buttonAddProduct.addEventListener('click',function(){
    addProduct();
    displayProducts(productContainer);
    clearForm();
})
//Delete Function
function deleteProduct(index)
{
    productContainer.splice(index,1);
    localStorage.setItem("products",JSON.stringify(productContainer));
    displayProducts(productContainer);
}
// Clear Function
function clearForm()
{
    productNameInput.value=null;
    productPriceInput.value=null;
    productCategoryInput.value=null;
    productDescInput.value=null;
    productImageInput.value=null;
}
// Search Function
function searchProduct(term)
{
    let searched=[];
    for(let i=0;i<productContainer.length;i++)
    {
        if(productContainer[i].code.toLowerCase().includes(term.toLowerCase()))
        {
            searched.push(productContainer[i]);
        }
    }
    displayProducts(searched);
}
// SearchInput event =input =>any change done in the input 
searchInput.addEventListener('input',function(){
    searchProduct(this.value);
})
// Update Function
let updatedIndex;
function setFormData(index)
{
    updatedIndex=index;
    productNameInput.value=productContainer[index].code;
    productPriceInput.value=productContainer[index].price;
    productCategoryInput.value=productContainer[index].category;
    productDescInput.value=productContainer[index].desc;
    buttonAddProduct.classList.add("d-none");
    buttonUpdate.classList.remove("d-none");
    
}
function updateProduct()
{
    productContainer[updatedIndex].code=productNameInput.value;
    productContainer[updatedIndex].price=productPriceInput.value;
    productContainer[updatedIndex].category=productCategoryInput.value;
    productContainer[updatedIndex].desc=productDescInput.value;
    productContainer[updatedIndex].image=`./images/${productImageInput.files[0]?.name}`;
    displayProducts(productContainer);
    localStorage.setItem("products",JSON.stringify(productContainer));
    buttonAddProduct.classList.remove("d-none");
    buttonUpdate.classList.add("d-none");
}
buttonUpdate.addEventListener('click',function()
{
    updateProduct();
    clearForm();
})
function validateInput(input)
{
    let regex={
        productName:/^[A-Z][a-z]{2,8}$/,
        productPrice:/^[1-9][0-9][0-9][0-9]$/,
        productCategory:/^(Mobile|TV|laptop)$/,
        productDesc:/^.{4}$/
    }
    if(regex[input.id].test(input.value))
    {
        input.classList.add("is-valid");
        input.classList.remove("is-invalid");
        input.nextElementSibling.classList.replace("d-block","d-none");
        
    }
    else
    {
        input.classList.add("is-invalid");
        input.classList.remove("is-valid");
        input.nextElementSibling.classList.replace("d-none","d-block");
    }
    input.classList.remove("is-valid");
    
}
productDescInput.addEventListener("input",function(){
    validateInput(this);
})
productPriceInput.addEventListener("input",function(){
    validateInput(this);
})
productCategoryInput.addEventListener("input",function(){
    validateInput(this);
})
productNameInput.addEventListener("input",function(){
    validateInput(this);
})