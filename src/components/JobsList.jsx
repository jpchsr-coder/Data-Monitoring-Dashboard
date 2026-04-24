import React, { useMemo, useState } from "react";
import { Mutation, useQuery } from "@tanstack/react-query";
import "./jobslist.css"

const JobsList = () => {
    const [search, setSearch] = useState("")
    const [page, setPage] = useState(1)
    const [status, setStatus] = useState("")
    const [priority, setPriority] = useState("")
    const jobsPerPage = 5

    const fetchJobs = async () => {
        try {
            const response = await fetch("/data.json")
            const data = await response.json()
            console.log("data---------", data);
            return data


        } catch (err) {
            console.log(err);

        }
    }

    const { data, isError, isLoading } = useQuery({
        queryKey: ["jobs"],
        queryFn: fetchJobs,
        refetchInterval: 5000
    })

   const filterJobs = useMemo(() => {
    return data?.filter((job) => {
        const matchSearch = search
            ? job.title.toLowerCase().includes(search.toLowerCase())
            : true

        const matchStatus = status
            ? job.status.toLowerCase() === status.toLowerCase()
            : true

        const matchPriority = priority
            ? job.priority.toLowerCase() === priority.toLowerCase()
            : true

        return matchSearch && matchStatus && matchPriority
    })
}, [data, search, status, priority])

    const totalPage = Math.ceil(filterJobs?.length / jobsPerPage)

    console.log("jobs", data, totalPage);

    const paginationJobs = filterJobs?.slice(
        (page - 1) * jobsPerPage,
        page * jobsPerPage
    )

    return (
        <div className="container">
            <h1 className="header">LIst</h1>

            <div style={{
                display: "flex", textAlign: "center", gap: 10, marginBottom: "10px"
            }}>
                <input className="searchInput" value={search} onChange={(e) => {
                    if (e.target.value !== "") {
                        setSearch(e.target.value)
                    } else {
                        setSearch("")
                    }
                }} />
                {
                    search && <div onClick={() => {
                        setSearch("")
                        setPage(1)
                    }} >X</div>
                }
                <div>
                    <label>Status</label>
                    <select value={status} onChange={(e) => {
                        setStatus(e.target.value)
                        setSearch("")
                    }}>
                        <option value="">No Filter</option>
                        <option value="pending">pending</option>
                        <option value="running">running</option>
                        <option value="completed">completed</option>
                        <option value="failed">failed</option>
                    </select>
                </div>

                <div>
                    <label>Priority</label>
                    <select value={priority} onChange={(e) => {
                        setPriority(e.target.value)
                        setSearch("")
                    }}> <option value="">No Filter</option>
                        <option value="low">low</option>
                        <option value="medium">medium</option>
                        <option value="high">high</option>
                    </select>
                </div>
                {
                    (search || status || priority) && (
                        <button onClick={() => {
                            setSearch("")
                            setStatus("")
                            setPriority("")
                            setPage(1)
                        }}>Reset Filter</button>
                    )
                }
            </div>



            <table>
                <thead>
                    <tr className="headerRow">
                        <th className="th">Id</th>
                        <th className="th">title</th>
                        <th className="th">status</th>
                        <th className="th">priority</th>
                        <th className="th">createdAt</th>
                        <th className="th">updatedAt</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        paginationJobs?.map((item) => {
                            return (
                                <tr key={item?.id}>
                                    <td className="th">{item?.id}</td>
                                    <td className="th">{item?.title}</td>
                                    <td className="th"><select value={item?.status} onChange={() => {
                                        console.log(item?.status);

                                    }}>
                                        <option value="">No Filter</option>
                                        <option value="pending">pending</option>
                                        <option value="running">running</option>
                                        <option value="completed">completed</option>
                                        <option value="failed">failed</option>
                                    </select></td>
                                    <td className="th"><select value={item?.priority} onChange={() => {
                                        console.log(item?.status);

                                    }}>
                                        <option value="">No Filter</option>
                                        <option value="low">low</option>
                                        <option value="medium">medium</option>
                                        <option value="high">high</option>

                                    </select></td>

                                    <td className="th">{item?.createdAt}</td>
                                    <td className="th">{item?.updatedAt}</td>
                                </tr>
                            )
                        })
                    }




                </tbody>

            </table>
            {
                paginationJobs?.length === 0 && (
                    <div style={{
                        textAlign: "center"
                    }}>No data Found</div>
                )
            }
            <div>
                <button onClick={() => {
                    setPage((p) => p - 1)
                }}>Prev</button>

                <button onClick={() => {
                    setPage((p) => p + 1)
                }}>Next</button>
            </div>
        </div>
    )
}

export default JobsList;