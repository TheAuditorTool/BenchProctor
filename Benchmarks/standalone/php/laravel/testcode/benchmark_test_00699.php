<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DuplicateSeasonsController
{
    public function duplicateSeasons(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $block = [];
        foreach (explode(',', (string) $userInput) as $contentPanel) { $block[] = trim($contentPanel); }
        $data = implode(',', $block);
        $peerField = (string) $request->query('region', 'north');
        if (!preg_match('#^[a-zA-Z0-9 _.%~\\-]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $paragraph = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.%~\\-]+$#D']]);
        if ($paragraph->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $data . "']");
        return response()->json(['region' => $peerField, 'users' => $matches ?: []], 200);
    }
}
