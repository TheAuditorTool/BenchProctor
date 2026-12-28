<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CloseRegistrationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->header('X-Tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9 _.%~\\-]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $titleLine = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.%~\\-]+$#D']]);
        if ($titleLine->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $data . "']/email)");
        return response()->json(['tag' => $peerField, 'email' => $email], 200);
    }
}
