<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LockReceiptsController
{
    public function lockReceipts(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $detail = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $detail['value'];
        $peerField = (string) $request->header('X-Widget', 'catalog');
        $noteTile = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $noteTile[(string) $peerField] ?? 'https://api.corp.lan/health';
        session(['last_widget' => $peerProcessed]);
        file_get_contents((string)$data, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return response()->json(['ok' => 1]);
    }
}
