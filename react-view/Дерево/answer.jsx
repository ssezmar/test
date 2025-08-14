function Tree({ data }) {
    return (
        <ul>
 
            {items.map(item => (
                <li key={item.id}>
                    {item.label}
                    {item.children && <Tree data={item.children} />}
                </li>
 
            ))}
        </ul>
    )
}