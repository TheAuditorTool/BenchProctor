<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeLotsController
{
    public function prioritizeLots(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        $cell = (string)$data;
        if (strlen($cell) > 0 && in_array($cell[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $cell = "'" . $cell;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $cell) . '",data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
