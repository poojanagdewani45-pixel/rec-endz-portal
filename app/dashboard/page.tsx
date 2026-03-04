"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type CandidateStatus = "Submitted" | "Shortlisted" | "Rejected" | "Interview";

type Candidate = {
  id: string;
  name: string;
  experience: string | null;
  expected_ctc: string | null;
  ai_score: number | null;
  status: CandidateStatus;
};

export default function Dashboard() {
  const [candidates, setCandidates] = useState<Candidate[]>([]);

  const fetchCandidates = useCallback(async () => {
    const { data, error } = await supabase.from("candidates").select("*");

    if (error) {
      alert(error.message);
      return;
    }

    setCandidates((data ?? []) as Candidate[]);
  }, []);

  const updateStatus = useCallback(
    async (id: string, newStatus: CandidateStatus) => {
      const { error } = await supabase
        .from("candidates")
        .update({ status: newStatus })
        .eq("id", id);

      if (error) {
        alert(error.message);
        return;
      }

      fetchCandidates();
    },
    [fetchCandidates]
  );

  // Initial client-side load of candidates.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void fetchCandidates();
  }, [fetchCandidates]);

  return (
    <div className="p-10">
      <h1 className="mb-6 text-2xl font-bold">Candidates</h1>

      {candidates.map((candidate) => (
        <div key={candidate.id} className="mb-4 rounded border p-4 shadow">
          <h2 className="text-lg font-semibold">{candidate.name}</h2>

          <p>Experience: {candidate.experience}</p>
          <p>Expected CTC: {candidate.expected_ctc}</p>
          <p>AI Score: {candidate.ai_score}%</p>
          <p>Status: {candidate.status}</p>

          <div className="mt-3 space-x-2">
            <button
              className="rounded bg-green-500 px-3 py-1 text-white"
              onClick={() => updateStatus(candidate.id, "Shortlisted")}
            >
              Shortlist
            </button>

            <button
              className="rounded bg-red-500 px-3 py-1 text-white"
              onClick={() => updateStatus(candidate.id, "Rejected")}
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
