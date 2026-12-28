<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowListingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $piece): string => strtoupper($piece[0]), (string) $userInput);
        $peerField = (string) $request->header('X-Template', 'index.html');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        session(['last_template' => is_file($peerCheckedPath)]);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        file_put_contents('/var/uploads/' . $data, 'data');
        return response()->json(['ok' => 1]);
    }
}
