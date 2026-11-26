import Link from "next/link";



export default function Header({title} : {title : string}){
    return(
        <header className ="bg-slate-900 text-white p-4">
            <p className="text-2xl font-bold"> {title}</p>

            <nav className="flex gap-4 mt-2"> 
                <Link href="/">Главная</Link>
                <Link href="/about">О проекте</Link>
                <Link href="/contact">Контакты</Link> 
            </nav>
        </header>
    )
}