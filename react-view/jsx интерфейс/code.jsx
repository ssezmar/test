const MapContext = createContext(null)
 
const Map = ({ center, ...others }) => {
    const mapElementRef = useRef(null)
    const [map, setMap] = useState(null)
 
    useEffect(() => {
        if (mapElementRef.current) {
 
            const mapInstance = new IndoorMap({ element: mapElementRef.current })
            mapInstance.setCenter(center[0], center[1])
            setMap(mapInstance)
        }
    }, [])
 
    return (
        <MapContext.Provider value={map}>
            <div ref={mapElementRef} {...others} />
        </MapContext.Provider>
    )
}
 
const Point = ({ position }) => {
    const map = useContext(MapContext)
    const pointRef = useRef(null)
 
    useEffect(() => {
        if (map) {
            const point = map.addPoint(position[0], position[1])
            pointRef.current = point
             
            // Cleanup function
            return () => {
                if (pointRef.current) {
                    map.removePoint(pointRef.current)
                }
            }
        }
    }, [position, map])
 
    return null
}