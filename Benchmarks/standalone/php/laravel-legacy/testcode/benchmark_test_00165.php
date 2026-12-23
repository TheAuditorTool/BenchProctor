<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferLeadsController
{
    public function transferLeads(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $column) { $data = $userInput; }
        $columnEntry = (string) $data;
        if (!str_starts_with($columnEntry, '/') || str_starts_with($columnEntry, '//') || str_contains($columnEntry, '\\') || preg_match('/[\x00-\x20]/', $columnEntry)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return \Illuminate\Support\Facades\Redirect::away((string)$columnEntry);
    }
}
