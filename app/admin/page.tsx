"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Admin() {
  const [roleId, setRoleId] = useState("");
  const [name, setName] = useState("");
  const [experience, setExperience] = useState("");
  const [expectedCTC, setExpectedCTC] = useState("");

  async function addCandidate() {
    if (!roleId || !name) {
      alert("Role ID and Name are required");
      return;
    }

    const { error } = await supabase.from("candidates").insert([
      {
        role_id: roleId,
        name,
        experience,
        expected_ctc: expectedCTC,
        ai_score: Math.floor(Math.random() * 100),
        status: "Submitted",
      },
    ]);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Candidate Added");
    setName("");
    setExperience("");
    setExpectedCTC("");
  }

  return (
    <div className="p-10">
      <h1 className="text-xl font-bold">Add Candidate</h1>

      <input
        className="m-2 border p-2"
        placeholder="Role ID"
        value={roleId}
        onChange={(e) => setRoleId(e.target.value)}
      />
      <input
        className="m-2 border p-2"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="m-2 border p-2"
        placeholder="Experience"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
      />
      <input
        className="m-2 border p-2"
        placeholder="Expected CTC"
        value={expectedCTC}
        onChange={(e) => setExpectedCTC(e.target.value)}
      />

      <button
        className="rounded bg-blue-600 px-4 py-2 text-white"
        onClick={addCandidate}
      >
        Submit Candidate
      </button>
    </div>
  );
}
