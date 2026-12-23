<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignPayoutsController
{
    public function reassignPayouts(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $paragraph) { $parts[] = trim($paragraph); }
        $data = implode(',', $parts);
        ini_set('yaml.decode_php', '0');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }
}
