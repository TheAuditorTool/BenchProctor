<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinPlansController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        ['value' => $data] = ['value' => $userInput];
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
