<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitWarrantiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $slot = [];
        foreach (explode(',', (string) $userInput) as $tileExtent) { $slot[] = trim($tileExtent); }
        $data = implode(',', $slot);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
