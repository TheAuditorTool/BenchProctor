<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenAssetsController
{
    public function reopenAssets(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $extent = explode(',', $userInput);
        $data = implode(' ', $extent);
        $chunkStrip = (float)$data;
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$chunkStrip . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
