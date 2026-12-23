<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewProductsController
{
    public function reviewProducts(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $peerField = (string) $request->header('X-Order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$userInput)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        file_put_contents('output.csv', (string)$userInput . ',data' . "\n", FILE_APPEND);
        return response()->json(['order' => $peerField, 'ok' => 1]);
    }
}
