const BASE_URL = "https://crudcrud.com/api/f7f8f4996f744e1e80de8c3ed316ce40/RestaurantApp"
async function handleFormSubmit(event) {
    event.preventDefault()

    // console.log("testtsts")
    // console.log(event.target.price.value)
    const price = event.target.price.value
    const itemName = event.target.itemName.value
    const tableNum = event.target.tableNum.value
    // console.log(price, itemName, tableNum)
    // console.log(tableNum)

    // const li = document.createElement('li')
    const tableData = { price, itemName, tableNum }
    // li.textContent = `${price} - ${itemName}`
    // if (tableNum === 'table1') {
    try {

        const res = await axios.post(BASE_URL, tableData)
        displayOrder(res.data)
        event.target.reset()
    }
    catch (err) {
        console.log(err)
    }
    // const table = document.getElementById('tableId1')
    // table.appendChild(li)
    // }
    // else if (tableNum === 'table2') {
    //     // const table = document.getElementById('tableId2')
    //     // table.appendChild(li)
    // }

}

function displayOrder(order) {
    const li = document.createElement('li');
    li.textContent = `${order.price} - ${order.itemName}`;

    if (!order.tableNum || typeof order.tableNum !== 'string') {
        console.warn('Invalid table number in order:', order);
        return;
    }

    const tableId = `tableId${order.tableNum.replace('table', '')}`;
    const table = document.getElementById(tableId);

    if (table) {
        table.appendChild(li);
    } else {
        console.warn(`No element found for table: ${tableId}`);
    }
}



document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await axios.get(BASE_URL);
        response.data.forEach(order => {
            displayOrder(order);
        });
    } catch (err) {
        console.error("Error fetching from server:", err);
    }
});
// document.addEventListener('DOMContentLoaded', async () => {
//     try {
//         const response = await axios.get(BASE_URL)
//         const d = response.data
//         for (var i = 0; i < d.length; i++) {
//             const li = document.createElement('li')
//             if (d[i].tableNum == 'table1') {
//                 const table = document.getElementById('tableId1')
//                 li.textContent = `${d[i].price} - ${d[i].itemName}`
//                 table.appendChild(li)
//             } else if (d[i].tableNum === 'table2') {
//                 const table = document.getElementById('tableId2')
//                 li.textContent = `${d[i].price} - ${d[i].itemName}`
//                 table.appendChild(li)
//             }
//             else if (d[i].tableNum === 'table3') {
//                 const table = document.getElementById('tableId3')
//                 li.textContent = `${d[i].price} - ${d[i].itemName}`
//                 table.appendChild(li)
//             }
//             else if (d[i].tableNum === 'table4') {
//                 const table = document.getElementById('tableId4')
//                 li.textContent = `${d[i].price} - ${d[i].itemName}`
//                 table.appendChild(li)
//             }
//         }
//     }
//     catch (err) {
//         console.log(err)
//     }
// })