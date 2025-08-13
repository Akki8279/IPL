import { Link } from "react-router-dom";
import data from "./data";
import { useEffect, useState } from "react";

function Home() {
  const [dataNew, setData] = useState(data);

  async function FetchHome() {
    const url = "https://cricbuzz-cricket.p.rapidapi.com/matches/v1/recent";
    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": 
          import.meta.env.VITE_API_KEY,
        "x-rapidapi-host": "cricbuzz-cricket.p.rapidapi.com",
      },
    };

    try {
      const response = await fetch(url, options);
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(()=>{
    FetchHome();
  },[])

  return (
    <div className="bg-black flex justify-center overflow-x-hidden pb-2">
      <div className="bg-gray-900 w-full text-white flex flex-wrap md:w-[80%] lg:w-[50%]">
        {dataNew?.typeMatches.map(({ seriesMatches }) => {
          const filteredSeries = seriesMatches.filter(
            ({ seriesAdWrapper }) => seriesAdWrapper
          );

          return filteredSeries.map(({ seriesAdWrapper: { matches } }) => {
            return matches.map((match, i) => {
              const {
                matchInfo: {
                  matchId,
                  matchDesc,
                  startDate,
                  team1: { teamSName: team1Name },
                  team2: { teamSName: team2Name },
                  status,
                },
                matchScore,
              } = match;

              const t1 = matchScore?.team1Score?.inngs1;
              const t2 = matchScore?.team2Score?.inngs1;

              const team1Score = t1
                ? `${t1.runs}/${t1.wickets} (${t1.overs} ov)`
                : "-";

              const team2Score = t2
                ? `${t2.runs}/${t2.wickets} (${t2.overs} ov)`
                : "-";

              return (
                <Link
                  key={matchId || i}
                  to={`/matchDetail/${matchId}`}
                  className="w-1/2 p-1"
                >
                  <div className="border p-2 h-full bg-gray-800 rounded">
                    <div className="flex justify-between text-sm mb-1">
                      <p>{matchDesc}</p>
                      <p>
                        {new Date(Number(startDate)).toLocaleDateString(
                          "en-GB",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </p>
                    </div>
                    <div>
                      <div className="flex justify-between font-semibold">
                        <p>{team1Name}</p>
                        <p>{team1Score}</p>
                      </div>
                      <div className="flex justify-between font-semibold">
                        <p>{team2Name}</p>
                        <p>{team2Score}</p>
                      </div>
                    </div>
                    <p className="mt-1 text-xs">{status}</p>
                  </div>
                </Link>
              );
            });
          });
        })}
      </div>
    </div>
  );
}

export default Home;
