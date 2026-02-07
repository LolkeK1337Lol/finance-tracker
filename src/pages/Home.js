import {
    db
} from "../firebase";
import {
    useEffect,
    useState
} from "react";
import {
    collection,
    onSnapshot
} from "firebase/firestore";
import TransactionModal from "../components/TransactionModal";
import TransactionItem from "../components/TransactionItem";

export default function Home() {
    const [transactions, setTransactions] = useState([]);
    const [categories, setCategories] = useState([]);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {


        const unsubscribeTransactions = onSnapshot(
            collection(db, 'transactions'),
            (snapshot) => {
                const transactionsData = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setTransactions(transactionsData);
                setLoading(false);
            },
            (error) => {
                console.error("Ошибка загрузки транзакций:", error);
                setLoading(false);
            }
        );


        const unsubscribeCategories = onSnapshot(
            collection(db, 'categories'),
            (snapshot) => {
                const categoriesData = {};
                snapshot.forEach(doc => {
                    categoriesData[doc.id] = doc.data();
                });
                setCategories(categoriesData);
            },
            (error) => {
                console.error("Ошибка загрузки категорий:", error);
            }
        );

        return () => {
            unsubscribeTransactions();
            unsubscribeCategories();
        };
    }, []);


    const total = transactions.reduce((sum, tx) => {
        const cat = categories[tx.category];
        if (!cat) return sum;
        return cat.type === 'income' ?
            sum + tx.amount :
            sum - Math.abs(tx.amount);
    }, 0);


    const sortedTransactions = [...transactions].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    if (loading) {
        return <div className = "container" > Loading transactions... < /div>;
    }

    return ( <
        div className = "container" >
        <
        div className = "top-bar" >
        <
        div className = "total" > Total: {
            total
        }
        KGS < /div> <
        button onClick = {
            () => setOpen(true)
        } > Add Transaction < /button> < /
        div >

        {
            sortedTransactions.length === 0 ? ( <
                p style = {
                    {
                        textAlign: 'center',
                        color: '#666'
                    }
                } >
                No transactions yet.Add your first transaction!
                <
                /p>
            ) : (
                sortedTransactions.map(tx => ( <
                    TransactionItem key = {
                        tx.id
                    }
                    id = {
                        tx.id
                    }
                    tx = {
                        tx
                    }
                    categories = {
                        categories
                    }
                    />
                ))
            )
        }

        {
            open && < TransactionModal close = {
                () => setOpen(false)
            }
            />} < /
            div >
        );
    }