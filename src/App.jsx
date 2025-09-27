import { useState, useEffect } from "react";

function App() {
  const [preCountdown, setPreCountdown] = useState(10);
  const [auctionCountdown, setAuctionCountdown] = useState(30);
  const [auctionStarted, setAuctionStarted] = useState(false);
  const [auctionEnded, setAuctionEnded] = useState(false);

  const [totalBid, setTotalBid] = useState(0);
  const [selectedBid, setSelectedBid] = useState(null);

  const bids = [50, 100, 150, 200];

  useEffect(() => {
    if (preCountdown > 0) {
      const timer = setTimeout(() => setPreCountdown((prev) => prev - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setAuctionStarted(true);
    }
  }, [preCountdown]);

  useEffect(() => {
    if (auctionStarted && !auctionEnded && auctionCountdown > 0) {
      const timer = setTimeout(
        () => setAuctionCountdown((prev) => prev - 1),
        1000
      );
      return () => clearTimeout(timer);
    } else if (auctionCountdown === 0) {
      setAuctionEnded(true);
    }
  }, [auctionStarted, auctionCountdown, auctionEnded]);

  const handleSelectBid = (amount) => {
    setSelectedBid(amount);
  };

  const handleSubmitBid = () => {
    if (selectedBid) {
      setTotalBid((prev) => prev + selectedBid);
      setSelectedBid(null);
    }
  };

  return (
    <div className="flex flex-col items-center justify-evenly container mx-auto h-screen bg-slate-400">
      <div className="bg-slate-600 flex w-full h-40 text-white justify-center items-center text-2xl font-bold">
        {!auctionStarted
          ? `Auction starts in: ${preCountdown}`
          : !auctionEnded
          ? `Auction will end in: ${auctionCountdown}`
          : "Auction Ended"}
      </div>

      <div className="bg-slate-600 flex w-full h-40 text-white justify-center items-center text-2xl">
        Current Bidding Number: ${totalBid}
      </div>

      <div className="bg-slate-600 flex w-full h-40 text-white justify-center items-center gap-6">
        {bids.map((amount) => (
          <button
            key={amount}
            onClick={() => handleSelectBid(amount)}
            disabled={!auctionStarted || auctionEnded}
            className={`px-8 py-4 rounded ${
              selectedBid === amount ? "bg-green-400" : "bg-blue-300"
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            ${amount}
          </button>
        ))}
      </div>

      <div className="bg-slate-600 flex w-full h-40 text-white justify-center items-center">
        <button
          onClick={handleSubmitBid}
          disabled={!auctionStarted || auctionEnded || !selectedBid}
          className="bg-blue-400 px-8 py-4 rounded disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit Bid
        </button>
      </div>

      {auctionEnded && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70">
          <div className="bg-white p-8 rounded-lg text-center shadow-xl">
            <h2 className="text-2xl font-bold mb-4">Bidding is Over</h2>
            <p className="mb-4">
              The winner is <span className="font-semibold">User 1</span> with a
              bidding number of <span className="font-bold">${totalBid}</span>
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-blue-500 text-white px-6 py-2 rounded"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
