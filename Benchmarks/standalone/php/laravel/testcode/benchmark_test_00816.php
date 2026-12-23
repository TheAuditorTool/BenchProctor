<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CloseParcelsController
{
    public function closeParcels(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        json_decode($data, true);
        return response()->json(['ok' => 1]);
    }
}
