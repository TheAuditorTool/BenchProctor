<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackBenefitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        $tile = preg_split('/\s+/', $userInput);
        $data = implode(' ', $tile);
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
