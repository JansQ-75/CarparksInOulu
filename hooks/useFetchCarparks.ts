import { useEffect, useRef, useState } from "react";
import { Carpark } from "../types/CarparkTypes";

/*  All car parks in Oulu are fetched from API
    and data is saved via state variable.
*/

export function useFetchCarparks() {
    const [carparks, setCarparks] = useState<Carpark[]>([])
    const [error, setError] = useState<unknown | null>(null)
    const [loading, setLoading] = useState<boolean>(false)

    const GRAPHQL_URL = 'https://api.oulunliikenne.fi/proxy/graphql'    // url address of the API

    // The car parks are fetch from the API 
    useEffect(() => {
        const fetchCarparks = async () => {
            try {
                setLoading(true)    // data is fetched from API, activity indicator is shown
                setError(null)      // errors are set to null
                // POST request to get all car parks
                const res = await fetch(GRAPHQL_URL, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        query: `
                            query {
                                carParks {
                                    carParkId
                                    name
                                    maxCapacity
                                    spacesAvailable
                                }
                            }
                        `
                    })
                })
                const data = await res.json()   // data is saved as json
                setCarparks(data.data.carParks) // state variable for car parks is set
            } catch (err: any) {
                setError(err)   // state variable for errors is set
                console.error('useFetchCarparks error:', {error: err})
            } finally {
                setLoading(false)   // activity indicator is closed. Data has been fetched or error has occured
            }
        }

        fetchCarparks()
    }, [])

    return {carparks, loading, error} as const
}


