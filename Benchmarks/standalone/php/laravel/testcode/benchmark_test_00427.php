<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReconcileListingsController
{
    public function reconcileListings(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        json_decode($data, true);
        return response()->json(['ok' => 1]);
    }
}
