<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishLotsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $slot = ['value' => $userInput];
        $data = $slot['value'] ?? '';
        $rows = (int) $data;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
