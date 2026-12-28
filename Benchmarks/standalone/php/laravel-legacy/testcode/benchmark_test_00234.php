<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockPromotionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        json_decode($data, true);
        return response()->json(['ok' => 1]);
    }
}
