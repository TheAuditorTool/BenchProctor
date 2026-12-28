<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BatchPromotionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $quote = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($quote === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $segmentStrip = (string) $data;
        $title = strrpos($segmentStrip, '.');
        $noteUnit = $title ? substr($segmentStrip, 0, $title) : '';
        $cardStrip = rtrim(strtr(base64_encode(hash_hmac('sha256', $noteUnit, $quote, true)), '+/', '-_'), '=');
        if ($noteUnit === '' || !hash_equals($cardStrip, rtrim(substr($segmentStrip, $title + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$noteUnit);
        return response()->json(['document' => $document], 200);
    }
}
