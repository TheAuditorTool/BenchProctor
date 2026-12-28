<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleCarriersController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $rows = (int) $data;
        $tilePart = $rows * 8;
        if (!is_int($tilePart)) { return response()->json(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray($tilePart);
        return response()->json(['slots' => $slots->getSize()], 200);
    }
}
