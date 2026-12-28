<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignPledgesController
{
    public function assignPledges(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $note) { $data = $userInput; }
        $peerField = (string) $request->query('cancel', '/account');
        $sheetStrip = (string) $peerField;
        if (!str_starts_with($sheetStrip, '/') || str_starts_with($sheetStrip, '//') || str_contains($sheetStrip, '\\') || preg_match('/[\x00-\x20]/', $sheetStrip)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_cancel' => $sheetStrip]);
        $paragraphLot = (string) $data;
        if (!str_starts_with($paragraphLot, '/') || str_starts_with($paragraphLot, '//') || str_contains($paragraphLot, '\\') || preg_match('/[\x00-\x20]/', $paragraphLot)) { return response()->json(['error' => 'invalid redirect'], 400); }
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$paragraphLot, ENT_QUOTES, 'UTF-8') . '">';
        return response($page)->header('Content-Type', 'text/html');
    }
}
