<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinShiftsController
{
    public function pinShifts(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        (new \Symfony\Component\Yaml\Parser())->parse($data, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return response()->json(['ok' => 1]);
    }
}
