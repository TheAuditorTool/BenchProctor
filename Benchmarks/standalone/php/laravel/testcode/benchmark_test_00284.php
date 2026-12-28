<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class EstimateBenefitsController
{
    public function estimateBenefits(Request $request)
    {
        $userInput = $request->getContent();
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $e) { $data = $userInput; }
        $peerField = (string) $request->query('hidden', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $block = (array) session('owned_records', []);
        $draftUnit = trim((string) $data);
        if (!ctype_digit($draftUnit) || !array_key_exists((int) $draftUnit, array_values($block))) { return response()->json(['error' => 'forbidden'], 403); }
        $summaryPiece = (string) array_values($block)[(int) $draftUnit];
        $document = DB::selectOne('SELECT name, body FROM documents WHERE id = ?', [(string) $summaryPiece]);
        return response()->json(['hidden' => $peerField !== '', 'document' => $document], 200);
    }
}
