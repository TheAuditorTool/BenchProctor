<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MergeProductsController
{
    public function mergeProducts(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $digest = hash('sha256', (string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
