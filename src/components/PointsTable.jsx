import { useState,useEffect } from "react";

function PointsTable() {
  const pointsData = {
    pointsTable: [
      {
        groupName: "Teams",
        pointsTableInfo: [
          {
            teamId: 186,
            teamName: "AKL",
            matchesPlayed: 7,
            matchesWon: 5,
            matchesDrawn: 1,
            noRes: 1,
            points: 100,
            nrr: "0.000",
            teamFullName: "Auckland",
            teamMatches: [
              {
                opponent: "Northern Knights",
                startdt: "1643932800000",
                result: "Won by 4 wkts",
                opponentSName: "NK",
                matchId: 39157,
                matchName: "10th Match",
              },
              {
                opponent: "Otago",
                startdt: "1644537600000",
                result: "Won by 213 runs",
                opponentSName: "OTG",
                matchId: 39162,
                matchName: "11th Match",
              },
              {
                opponent: "Canterbury",
                startdt: "1646265600000",
                result: "Won by 224 runs",
                opponentSName: "CAN",
                matchId: 39168,
                matchName: "13th Match",
              },
              {
                opponent: "Otago",
                startdt: "1646956800000",
                result: "Won by 158 runs",
                opponentSName: "OTG",
                matchId: 39167,
                matchName: "15th Match",
              },
              {
                opponent: "Northern Knights",
                startdt: "1647734400000",
                result:
                  "Match abandoned without a ball being bowled due to rain (no toss)",
                opponentSName: "NK",
                matchId: 39173,
                matchName: "16th Match",
              },
              {
                opponent: "Wellington",
                startdt: "1648425600000",
                result: "Won by 10 wkts",
                opponentSName: "WEL",
                matchId: 39183,
                matchName: "19th Match",
              },
              {
                opponent: "Central Districts",
                startdt: "1649116800000",
                result: "Match drawn",
                opponentSName: "CD",
                matchId: 44136,
                matchName: "22nd Match",
              },
              {
                opponent: "Canterbury",
                startdt: "1649721600000",
                result: "Loss by 98 runs",
                opponentSName: "CAN",
                matchId: 44141,
                matchName: "24th Match",
              },
            ],
            form: ["W", "A", "W", "D", "L"],
          },
          {
            teamId: 312,
            teamName: "CAN",
            matchesPlayed: 7,
            matchesWon: 3,
            matchesLost: 1,
            matchesDrawn: 3,
            points: 73,
            nrr: "0.000",
            teamFullName: "Canterbury",
            teamMatches: [
              {
                opponent: "Central Districts",
                startdt: "1634947200000",
                result: "Match drawn",
                opponentSName: "CD",
                matchId: 39122,
                matchName: "2nd Match",
              },
              {
                opponent: "Wellington",
                startdt: "1635638400000",
                result: "Won by 294 runs",
                opponentSName: "WEL",
                matchId: 39123,
                matchName: "3rd Match",
              },
              {
                opponent: "Wellington",
                startdt: "1636243200000",
                result: "Loss by 314 runs",
                opponentSName: "WEL",
                matchId: 39138,
                matchName: "6th Match",
              },
              {
                opponent: "Northern Knights",
                startdt: "1636934400000",
                result: "Won by 2 wkts",
                opponentSName: "NK",
                matchId: 39148,
                matchName: "7th Match",
              },
              {
                opponent: "Auckland",
                startdt: "1646265600000",
                result: "Loss by 224 runs",
                opponentSName: "AKL",
                matchId: 39168,
                matchName: "13th Match",
              },
              {
                opponent: "Central Districts",
                startdt: "1647734400000",
                result: "Match drawn",
                opponentSName: "CD",
                matchId: 39177,
                matchName: "18th Match",
              },
              {
                opponent: "Otago",
                startdt: "1648512000000",
                result: "Match drawn",
                opponentSName: "OTG",
                matchId: 39192,
                matchName: "21th Match",
              },
              {
                opponent: "Auckland",
                startdt: "1649721600000",
                result: "Won by 98 runs",
                opponentSName: "AKL",
                matchId: 44141,
                matchName: "24th Match",
              },
            ],
            form: ["W", "L", "D", "D", "W"],
          },
          {
            teamId: 294,
            teamName: "NK",
            matchesPlayed: 7,
            matchesWon: 3,
            matchesLost: 3,
            noRes: 1,
            points: 68,
            nrr: "0.000",
            teamFullName: "Northern Knights",
            teamMatches: [
              {
                opponent: "Canterbury",
                startdt: "1636934400000",
                result: "Loss by 2 wkts",
                opponentSName: "CAN",
                matchId: 39148,
                matchName: "7th Match",
              },
              {
                opponent: "Otago",
                startdt: "1637539200000",
                result: "Won by an innings and 74 runs",
                opponentSName: "OTG",
                matchId: 41551,
                matchName: "9th Match",
              },
              {
                opponent: "Auckland",
                startdt: "1643932800000",
                result: "Loss by 4 wkts",
                opponentSName: "AKL",
                matchId: 39157,
                matchName: "10th Match",
              },
              {
                opponent: "Wellington",
                startdt: "1646265600000",
                result: "Won by 213 runs",
                opponentSName: "WEL",
                matchId: 39163,
                matchName: "12th Match",
              },
              {
                opponent: "Central Districts",
                startdt: "1646956800000",
                result: "Won by 141 runs",
                opponentSName: "CD",
                matchId: 39172,
                matchName: "14th Match",
              },
              {
                opponent: "Auckland",
                startdt: "1647734400000",
                result:
                  "Match abandoned without a ball being bowled due to rain (no toss)",
                opponentSName: "AKL",
                matchId: 39173,
                matchName: "16th Match",
              },
              {
                opponent: "Central Districts",
                startdt: "1648512000000",
                result: "Match drawn",
                opponentSName: "CD",
                matchId: 39187,
                matchName: "20th Match",
              },
              {
                opponent: "Wellington",
                startdt: "1649203200000",
                result: "Loss by 9 wkts",
                opponentSName: "WEL",
                matchId: 44131,
                matchName: "23rd Match",
              },
            ],
            form: ["W", "W", "A", "D", "L"],
          },
          {
            teamId: 105,
            teamName: "OTG",
            matchesPlayed: 8,
            matchesWon: 2,
            matchesLost: 4,
            matchesDrawn: 2,
            points: 61,
            nrr: "0.000",
            teamFullName: "Otago",
            teamMatches: [
              {
                opponent: "Wellington",
                startdt: "1634947200000",
                result: "Loss by 6 wkts",
                opponentSName: "WEL",
                matchId: 39117,
                matchName: "1st Match",
              },
              {
                opponent: "Central Districts",
                startdt: "1635638400000",
                result: "Match drawn",
                opponentSName: "CD",
                matchId: 39128,
                matchName: "4th Match",
              },
              {
                opponent: "Central Districts",
                startdt: "1636243200000",
                result: "Won by 161 runs",
                opponentSName: "CD",
                matchId: 39133,
                matchName: "5th Match",
              },
              {
                opponent: "Northern Knights",
                startdt: "1637539200000",
                result: "Loss by an innings and 74 runs",
                opponentSName: "NK",
                matchId: 41551,
                matchName: "9th Match",
              },
              {
                opponent: "Auckland",
                startdt: "1644537600000",
                result: "Loss by 213 runs",
                opponentSName: "AKL",
                matchId: 39162,
                matchName: "11th Match",
              },
              {
                opponent: "Auckland",
                startdt: "1646956800000",
                result: "Loss by 158 runs",
                opponentSName: "AKL",
                matchId: 39167,
                matchName: "15th Match",
              },
              {
                opponent: "Wellington",
                startdt: "1647734400000",
                result: "Won by 7 wkts",
                opponentSName: "WEL",
                matchId: 39182,
                matchName: "17th Match",
              },
              {
                opponent: "Canterbury",
                startdt: "1648512000000",
                result: "Match drawn",
                opponentSName: "CAN",
                matchId: 39192,
                matchName: "21th Match",
              },
            ],
            form: ["L", "L", "L", "W", "D"],
          },
          {
            teamId: 314,
            teamName: "WEL",
            matchesPlayed: 8,
            matchesWon: 2,
            matchesLost: 6,
            points: 58,
            nrr: "0.000",
            teamFullName: "Wellington",
            teamMatches: [
              {
                opponent: "Otago",
                startdt: "1634947200000",
                result: "Won by 6 wkts",
                opponentSName: "OTG",
                matchId: 39117,
                matchName: "1st Match",
              },
              {
                opponent: "Canterbury",
                startdt: "1635638400000",
                result: "Loss by 294 runs",
                opponentSName: "CAN",
                matchId: 39123,
                matchName: "3rd Match",
              },
              {
                opponent: "Canterbury",
                startdt: "1636243200000",
                result: "Loss by 314 runs",
                opponentSName: "CAN",
                matchId: 39138,
                matchName: "6th Match",
              },
              {
                opponent: "Central Districts",
                startdt: "1636934400000",
                result: "Loss by 7 wkts",
                opponentSName: "CD",
                matchId: 39152,
                matchName: "8th Match",
              },
              {
                opponent: "Northern Knights",
                startdt: "1646265600000",
                result: "Loss by 213 runs",
                opponentSName: "NK",
                matchId: 39163,
                matchName: "12th Match",
              },
              {
                opponent: "Otago",
                startdt: "1647734400000",
                result: "Loss by 7 wkts",
                opponentSName: "OTG",
                matchId: 39182,
                matchName: "17th Match",
              },
              {
                opponent: "Auckland",
                startdt: "1648425600000",
                result: "Loss by 10 wkts",
                opponentSName: "AKL",
                matchId: 39183,
                matchName: "19th Match",
              },
              {
                opponent: "Northern Knights",
                startdt: "1649203200000",
                result: "Won by 9 wkts",
                opponentSName: "NK",
                matchId: 44131,
                matchName: "23rd Match",
              },
            ],
            form: ["L", "L", "L", "L", "W"],
          },
          {
            teamId: 313,
            teamName: "CD",
            matchesPlayed: 7,
            matchesWon: 1,
            matchesLost: 2,
            matchesDrawn: 4,
            points: 56,
            nrr: "0.000",
            teamFullName: "Central Districts",
            teamMatches: [
              {
                opponent: "Canterbury",
                startdt: "1634947200000",
                result: "Match drawn",
                opponentSName: "CAN",
                matchId: 39122,
                matchName: "2nd Match",
              },
              {
                opponent: "Otago",
                startdt: "1635638400000",
                result: "Match drawn",
                opponentSName: "OTG",
                matchId: 39128,
                matchName: "4th Match",
              },
              {
                opponent: "Otago",
                startdt: "1636243200000",
                result: "Loss by 161 runs",
                opponentSName: "OTG",
                matchId: 39133,
                matchName: "5th Match",
              },
              {
                opponent: "Wellington",
                startdt: "1636934400000",
                result: "Won by 7 wkts",
                opponentSName: "WEL",
                matchId: 39152,
                matchName: "8th Match",
              },
              {
                opponent: "Northern Knights",
                startdt: "1646956800000",
                result: "Loss by 141 runs",
                opponentSName: "NK",
                matchId: 39172,
                matchName: "14th Match",
              },
              {
                opponent: "Canterbury",
                startdt: "1647734400000",
                result: "Match drawn",
                opponentSName: "CAN",
                matchId: 39177,
                matchName: "18th Match",
              },
              {
                opponent: "Northern Knights",
                startdt: "1648512000000",
                result: "Match drawn",
                opponentSName: "NK",
                matchId: 39187,
                matchName: "20th Match",
              },
              {
                opponent: "Auckland",
                startdt: "1649116800000",
                result: "Match drawn",
                opponentSName: "AKL",
                matchId: 44136,
                matchName: "22nd Match",
              },
            ],
            form: ["W", "L", "D", "D", "D"],
          },
        ],
      },
    ],
    appIndex: {
      seoTitle: "Plunket Shield 2021-22 Points Table | Cricbuzz.com",
      webURL:
        "www.cricbuzz.com/cricket-series/3718/plunket-shield-2021-22/points-table",
    },
  };

  const [tableData, setTableData] = useState(
    pointsData.pointsTable[0].pointsTableInfo
  );
  async function fetchPointsTable() {
    const url =
      "https://cricbuzz-cricket.p.rapidapi.com/stats/v1/series/7607/points-table";
    const options = {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": import.meta.env.VITE_API_KEY,
        "X-RapidAPI-Host": "cricbuzz-cricket.p.rapidapi.com",
      },
    };

    try {
      const response = await fetch(url, options);
      const result = await response.json();
      setTableData(result.pointsTable[0].pointsTableInfo);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchPointsTable()
    setTableData(pointsData.pointsTable[0].pointsTableInfo);
  }, []);

  return (
    <div className="bg-black min-h-screen flex justify-center items-start p-4">
      <div className="bg-gray-700 w-full max-w-4xl p-4 rounded-md text-white overflow-x-auto">
        {/* Header */}
        <div className="hidden sm:flex gap-3 border-b border-gray-600 pb-2 mb-2 font-semibold sticky top-0 bg-gray-700 z-10">
          <span className="w-6 text-center">#</span>
          <span className="flex-1 min-w-[120px]">Team</span>
          <span className="w-12 text-center">Played</span>
          <span className="w-12 text-center">Won</span>
          <span className="w-12 text-center">Lost</span>
          <span className="w-12 text-center">Drawn</span>
          <span className="w-16 text-center">NRR</span>
          <span className="w-12 text-center">Points</span>
          <span className="flex-1 min-w-[80px]">Form</span>
        </div>

        {/* Mobile Header Labels for each row */}
        {tableData.map(
          (
            {
              form,
              teamFullName,
              matchesPlayed,
              matchesWon,
              matchesDrawn,
              matchesLost,
              points,
              nrr,
            },
            i
          ) => {
            return (
              <div
                key={i}
                className="sm:flex sm:gap-3 sm:border-b sm:border-gray-600 sm:py-2 bg-gray-800 rounded mb-3 p-3 sm:p-0"
              >
                {/* Mobile view: label + value stacked */}
                <div className="sm:hidden grid grid-cols-[auto_auto] gap-x-4 gap-y-1">
                  <span className="font-semibold">#</span>
                  <span>{i + 1}</span>

                  <span className="font-semibold">Team</span>
                  <span>{teamFullName}</span>

                  <span className="font-semibold">Played</span>
                  <span>{matchesPlayed}</span>

                  <span className="font-semibold">Won</span>
                  <span>{matchesWon}</span>

                  <span className="font-semibold">Lost</span>
                  <span>{matchesLost}</span>

                  <span className="font-semibold">Drawn</span>
                  <span>{matchesDrawn}</span>

                  <span className="font-semibold">NRR</span>
                  <span>{nrr}</span>

                  <span className="font-semibold">Points</span>
                  <span>{points}</span>

                  <span className="font-semibold">Form</span>
                  <span>{form.join(", ")}</span>
                </div>

                {/* Desktop view */}
                <div className="hidden sm:flex gap-3 w-full items-center">
                  <span className="w-6 text-center">{i + 1}</span>
                  <span className="flex-1 min-w-[120px]">{teamFullName}</span>
                  <span className="w-12 text-center">{matchesPlayed}</span>
                  <span className="w-12 text-center">{matchesWon}</span>
                  <span className="w-12 text-center">{matchesLost}</span>
                  <span className="w-12 text-center">{matchesDrawn}</span>
                  <span className="w-16 text-center">{nrr}</span>
                  <span className="w-12 text-center">{points}</span>
                  <span className="flex-1 min-w-[80px]">{form.join(", ")}</span>
                </div>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
}

export default PointsTable;
