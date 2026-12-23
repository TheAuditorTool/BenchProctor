<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitStoresController
{
    public function submitStores(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $data = str_replace("\0", '', $userInput);
        $rows = (int) $data;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
