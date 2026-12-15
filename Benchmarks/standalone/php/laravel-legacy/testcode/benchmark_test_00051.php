<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ListWishlistsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$userInput)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $userInput;
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$processed . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
