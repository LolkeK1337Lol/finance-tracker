import {
    ref,
    onValue
} from "firebase/database";
import {
    db
} from "../firebase";
import {
    useEffect,
    useState
} from "react";
import TransactionModal from "../components/TransactionModal";
import TransactionItem from "../components/TransactionItem";
import Loading from "../components/Loading"; // Добавляем импорт

export default function Home() {
    const [transactions, setTransactions] = useState({});
    const [categories, setCategories] = useState({});
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(true); // Добавляем состояние загрузки

    useEffect(() => {
        setLoading(true);
        const transactionsRef = ref(db, 'transactions');
        const categoriesRef = ref(db, 'categories');

        onValue(transactionsRef, (snapshot) => {
            setTransactions(snapshot.val() || {});
            setLoading(false);
        });

        onValue(categoriesRef, (snapshot) => {
            setCategories(snapshot.val() || {});
        });
    }, []);

    const total = Object.values(transactions).reduce((sum, t) => {
        const cat = categories[t.category];
        if (!cat) return sum;
        return cat.type === 'income' ?
            sum + t.amount :
            sum - t.amount;
    }, 0);

    // Добавляем проверку загрузки
    if (loading) {
        return ( <
            div className = "container" >
            <
            Loading / >
            <
            /div>
        );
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
        } > Add < /button> < /
        div >

        {
            Object.entries(transactions)
            .sort((a, b) => new Date(b[1].createdAt) - new Date(a[1].createdAt))
            .map(([id, tx]) => ( <
                TransactionItem key = {
                    id
                }
                id = {
                    id
                }
                tx = {
                    tx
                }
                categories = {
                    categories
                }
                />
            ))
        }

        {
            open && < TransactionModal close = {
                () => setOpen(false)
            }
            />} < /
            div >
        );
    }