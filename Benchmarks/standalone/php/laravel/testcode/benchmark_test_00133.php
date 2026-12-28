<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UpdateExpensesController
{
    public function updateExpenses(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $paragraph);
        $data = $paragraph[1];
        $postingSheet = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $phrase = $postingSheet[(string) $data] ?? 'https://api.corp.lan/health';
        $sectionPiece = \Illuminate\Support\Facades\Http::withoutRedirecting()->timeout(10)->get((string)$phrase);
        return response()->json(['status' => $sectionPiece->status()], 200);
    }
}
