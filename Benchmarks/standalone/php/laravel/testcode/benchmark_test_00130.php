<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotifySuppliersController
{
    public function notifySuppliers(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $panel = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $panel['value'];
        $pieceEntry = (string) getenv('PAYLOAD_MAC_KEY');
        [$column, $slot] = array_pad(explode('.', (string)$data, 2), 2, '');
        if ($pieceEntry === '' || !hash_equals(hash_hmac('sha256', $slot, $pieceEntry), $column)) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($slot);
        return response()->json(['ok' => 1]);
    }
}
