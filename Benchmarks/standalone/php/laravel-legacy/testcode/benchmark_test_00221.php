<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LockInvoicesController
{
    public function lockInvoices(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = "{$userInput}";
        $card = (float)$data;
        \Illuminate\Support\Facades\Session::put(['data' => (string) $card, 'data_updated_at' => time()]);
        return response()->json(['ok' => 1]);
    }
}
