const form = document.getElementById('form-item')
const body = document.body

const inputItem = document.getElementById('input-item')

const addItemBtn = document.querySelector('.Btn-addItem');

const Itemlist = document.querySelector('.item-list')

const clearAll = document.getElementById('Clear-all')

const itemFilter = document.getElementById('Filter-items')


form.addEventListener('submit', function addItem(e){

    // stop auto submission

    e.preventDefault()

    //check if error message is displayed and remove it

    const newItem = inputItem.value 
    const existingEror = document.querySelector('.error-container')

    if(existingEror){
        existingEror.remove()
    }

    // error message

    if(newItem === ''){
        const erroContainer = document.createElement('div')

        erroContainer.className='error-container'

        console.log('error container created')

        const errorMsg = document.createElement('p')

        const error = document.createTextNode('Please enter text')

        errorMsg.appendChild(error)

        erroContainer.append(errorMsg)

        body.querySelector('main').prepend(erroContainer)

        return 
    } 
    
    // create the list element

    const listItem = document.createElement('li')


    // create a textnode for the items. 
    const itemContent = document.createTextNode(newItem)

    const closeBtn = createBtn()

    listItem.appendChild(itemContent)

    listItem.appendChild(closeBtn)

    listItem.classList.add('item-row' )

    Itemlist.appendChild(listItem)


    inputItem.value = ''

    displayUI()

   

    
    

}

)



// functions


//Function to create Buttons that go into list item
function createBtn(){
    const deleteBtn = document.createElement('button')
    deleteBtn.innerHTML= ' <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-2 md:size-6 text-red-500"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>'


    //adding event listener to deleteBtn

    deleteBtn.addEventListener('click', deleteItem)

    

    return deleteBtn

    
}



//delete function
function deleteItem(e){

    e.currentTarget.parentElement.remove()
    displayUI()

}


//function to clear all items.

function clearItems(){
    while(Itemlist.firstChild){
        Itemlist.removeChild(Itemlist.firstChild)
        displayUI()

        
    }

    

    
}


//Function to display clear all buttons and flilter field

function displayUI(){

    if (Itemlist.childElementCount === 0){
    clearAll.classList.add('hidden')
    itemFilter.classList.add('hidden')}
    else{

    clearAll.classList.remove('hidden')
    itemFilter.classList.remove('hidden')

}


}


function FilterInput(e){

    const filterText = itemFilter.value.toLowerCase()

    const listOfItems = Array.from(Itemlist.children)

    

    for (const item of listOfItems){

        const itemText = item.firstChild.textContent.toLowerCase()

        
        if(itemText.includes(filterText)){

            item.classList.remove('hidden')
            
        } else{
            item.classList.add('hidden')
        }
    }

   
}



//adding eventlisteners

clearAll.addEventListener('click',clearItems)

itemFilter.addEventListener('input', FilterInput)




displayUI()


