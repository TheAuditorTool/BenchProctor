<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScheduleBatchesController
{
    public function scheduleBatches(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $slot = preg_split('/\s+/', $userInput);
        $data = implode(' ', $slot);
        $entryBatch = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($entryBatch === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $sentenceItem = (string) $data;
        $sentenceField = strrpos($sentenceItem, '.');
        $fieldLine = $sentenceField ? substr($sentenceItem, 0, $sentenceField) : '';
        $pageExtent = rtrim(strtr(base64_encode(hash_hmac('sha256', $fieldLine, $entryBatch, true)), '+/', '-_'), '=');
        if ($fieldLine === '' || !hash_equals($pageExtent, rtrim(substr($sentenceItem, $sentenceField + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($fieldLine, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return response()->json(['ok' => 1]);
    }
}
