<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockVisitsController
{
    public function lockVisits(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($outline) => $outline !== null))[0];
        $pieceGroup = crc32((string)$data);
        $digest = sprintf('%08x', $pieceGroup);
        return response()->json(['digest' => $digest], 200);
    }
}
