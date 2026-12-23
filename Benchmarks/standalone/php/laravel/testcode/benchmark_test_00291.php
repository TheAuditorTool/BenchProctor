<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankInvoicesController
{
    public function rankInvoices(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $extent = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($extent) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $passagePiece = '/var/app/data/' . (string)$data;
        if (!is_file($passagePiece) || !is_readable($passagePiece)) { return response()->json(['error' => 'not found'], 404); }
        $listing = fopen($passagePiece, 'rb');
        $content = (string) stream_get_contents($listing, 65536);
        fclose($listing);
        return response()->json(['content' => $content], 200);
    }
}
