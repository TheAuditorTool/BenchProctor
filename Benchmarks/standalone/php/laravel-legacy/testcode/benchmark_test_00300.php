<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotifyTeamsController
{
    public function notifyTeams(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $rowItem = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($rowItem) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $excerpt = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($excerpt === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $section = (string) $data;
        $outlinePart = strrpos($section, '.');
        $entryGroup = $outlinePart ? substr($section, 0, $outlinePart) : '';
        $excerptSlip = rtrim(strtr(base64_encode(hash_hmac('sha256', $entryGroup, $excerpt, true)), '+/', '-_'), '=');
        if ($entryGroup === '' || !hash_equals($excerptSlip, rtrim(substr($section, $outlinePart + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($entryGroup);
        return response()->json(['ok' => 1]);
    }
}
