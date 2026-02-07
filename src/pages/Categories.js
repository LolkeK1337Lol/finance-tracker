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
import CategoryModal from "../components/CategoryModal";
import CategoryItem from "../components/CategoryItem";

export default function Categories() {
    const [categories, setCategories] = useState([]);
    const [open, setOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onSnapshot(
            collection(db, 'categories'),
            (snapshot) => {
                const categoriesData = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));
                setCategories(categoriesData);
                setLoading(false);
            },
            (error) => {
                console.error("Ошибка загрузки категорий:", error);
                setLoading(false);
            }
        );

        return () => unsubscribe();
    }, []);

    if (loading) {
        return <div className = "container" > Loading categories... < /div>;
    }

    return ( <
        div className = "container" >
        <
        div className = "top-bar" >
        <
        h3 > Categories < /h3> <
        button onClick = {
            () => setOpen(true)
        } > Add Category < /button> < /
        div >

        {
            categories.length === 0 ? ( <
                p style = {
                    {
                        textAlign: 'center',
                        color: '#666'
                    }
                } >
                No categories yet.Add your first category!
                <
                /p>
            ) : (
                categories.map(cat => ( <
                    CategoryItem key = {
                        cat.id
                    }
                    id = {
                        cat.id
                    }
                    cat = {
                        cat
                    }
                    />
                ))
            )
        }

        {
            open && < CategoryModal close = {
                () => setOpen(false)
            }
            />} < /
            div >
        );
    }