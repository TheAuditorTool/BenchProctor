<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApprovePackagesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $cell = ['value' => $userInput];
        $data = $cell['value'] ?? '';
        $detailRecord = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $draft = $detailRecord[(string) $data] ?? 'https://api.corp.lan/health';
        $portionCard = curl_init((string)$draft);
        curl_setopt_array($portionCard, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($portionCard);
        $status = curl_getinfo($portionCard, CURLINFO_RESPONSE_CODE);
        return response()->json(['status' => $status], 200);
    }
}
