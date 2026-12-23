<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanAppointmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $slot = " \t";
        $data = implode("\n", array_map(function (string $slotPage) use ($slot): string { return rtrim($slotPage, $slot); }, explode("\n", (string) $userInput)));
        $panel = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($panel === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $cell = (string) $data;
        $column = strrpos($cell, '.');
        $passageStrip = $column ? substr($cell, 0, $column) : '';
        $paragraph = rtrim(strtr(base64_encode(hash_hmac('sha256', $passageStrip, $panel, true)), '+/', '-_'), '=');
        if ($passageStrip === '' || !hash_equals($paragraph, rtrim(substr($cell, $column + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($passageStrip);
        return response()->json(['ok' => 1]);
    }
}
