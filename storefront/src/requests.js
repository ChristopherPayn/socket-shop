const DB_URL = 'http://0.0.0.0:3000';

const getAccountByAccountNumber = async (accountNumber) => {
    const accountData = await fetch(`${DB_URL}/accounts?accountNumber:eq=${accountNumber}`);
    const accountJson = await accountData.json();
    console.log('FILTER: IN THE QUERY:', accountJson)
    return accountJson;
}

const updateAccount = async (accountId, newBalance) => {
    const options = {
        method: 'PATCH',
        headers: {
            'Content-Type': 'Application/json',
            Accept: 'Application/json'
        },
        body: JSON.stringify({
            balance: newBalance,
        }),
    };
    const resultData = await fetch(`${DB_URL}/accounts/${accountId}`, options);
    const resultJson = await resultData.json();
    console.log('UPDATEQUERY RESULT', resultJson);
};
