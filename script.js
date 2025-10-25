let transactions = JSON.parse(localStorage.getItem('transactions')) || [];

// Animated counter
function animateNumber(element, value){
    let current = parseInt(element.textContent.replace('$','')) || 0;
    let step = (value - current) / 20;
    let count = 0;
    let interval = setInterval(()=>{
        current += step;
        element.textContent='$'+Math.round(current);
        count++;
        if(count>=20){ element.textContent='$'+value; clearInterval(interval);}
    },20);
}

function updateSummary(){
    let income=0, expense=0;
    transactions.forEach(t => t.type==='income'?income+=t.amount:expense+=t.amount);
    animateNumber(document.getElementById('income'), income);
    animateNumber(document.getElementById('expense'), expense);
    animateNumber(document.getElementById('balance'), income-expense);
}


function renderTransactions(){
    document.getElementById('transaction-list').innerHTML='';
    document.getElementById('analytics-body').innerHTML='';
    transactions.forEach((t,index)=>{
        let li=document.createElement('li');
        li.classList.add(t.type);
        li.innerHTML=`<span>${t.date || new Date().toLocaleDateString()}</span> <span>${t.title}</span> <span class="${t.type}-color">$${t.amount}</span> <button onclick="deleteTransaction(${index})">Delete</button>`;
        document.getElementById('transaction-list').appendChild(li);

        let row=document.createElement('tr');
        row.innerHTML=`<td>${t.title}</td><td>$${t.amount}</td><td>${t.type}</td>`;
        document.getElementById('analytics-body').appendChild(row);
    });
}

document.getElementById('transaction-form').addEventListener('submit',e=>{
    e.preventDefault();
    let title=document.getElementById('title').value.trim();
    let amount=parseFloat(document.getElementById('amount').value);
    let type=document.getElementById('type').value;
    if(!title || isNaN(amount) || amount<=0){ alert("Enter valid values"); return; }
    transactions.push({title,amount,type,date:new Date().toLocaleDateString()});
    localStorage.setItem('transactions',JSON.stringify(transactions));
    document.getElementById('transaction-form').reset();
    updateSummary(); renderTransactions();
});

function deleteTransaction(index){
    transactions.splice(index,1);
    localStorage.setItem('transactions',JSON.stringify(transactions));
    updateSummary(); renderTransactions();
}

updateSummary(); renderTransactions();