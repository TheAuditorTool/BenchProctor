<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelPurchasesController
{
    public function cancelPurchases(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $data = str_replace("\0", '', $userInput);
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }
}
