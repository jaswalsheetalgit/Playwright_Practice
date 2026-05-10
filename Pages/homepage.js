
exports.homepage=class homepage
{
 constructor(page)
 {
    this.page=page;
    this.productList="//*[@id='tbodyid']//following::h4[@class='card-title']/a";
    this.addToCart="//*[text()='Add to cart']";
    this.password="#loginpassword";
 }

 
 async addProducttocart(productname)
 {
   const productList = await this.page.$$(this.productList);

   for(const product of productList)
   {
    if(productname === await product.textContent())
    {
        await product.click();
        break;
    }
   }

  //alert handling//
   await this.page.on('dialog',async dialog=> {

    if(dialog.message().includes('added'))
    {
       dialog.accept();
    }
   }

)

    await this.page.locator(this.addToCart).click();

 }
 
}