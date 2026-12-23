<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeRentalsController
{
    public function prioritizeRentals(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $parts = [];
        foreach (explode(',', (string) $userInput) as $entry) { $parts[] = trim($entry); }
        $data = implode(',', $parts);
        $cellColumn = realpath('/var/app/data/' . $data);
        if ($cellColumn === false || strpos($cellColumn, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        $moved = rename('/var/app/uploads/incoming.tmp', (string)$cellColumn);
        return response()->json(['moved' => $moved], 200);
    }
}
