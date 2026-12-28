<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ActivateWarehousesController
{
    public function activateWarehouses(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $content = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $content->payload;
        $itemRecord = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $sampleRow = $itemRecord[(string) $data] ?? 'https://api.corp.lan/health';
        $recordCard = \Illuminate\Support\Facades\Http::withoutRedirecting()->timeout(10)->get((string)$sampleRow);
        return response()->json(['status' => $recordCard->status()], 200);
    }
}
