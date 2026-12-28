<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RescheduleDonationsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $phrase = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($phrase) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $phraseLot = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        \Illuminate\Support\Facades\Session::flash('last_note', (string) $phraseLot);
        return response()->json(['ok' => 1]);
    }
}
