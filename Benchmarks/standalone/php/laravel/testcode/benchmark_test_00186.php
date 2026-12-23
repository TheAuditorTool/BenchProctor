<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PriceEnrollmentsController
{
    public function priceEnrollments(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $panel = explode(',', $userInput);
        $data = implode(' ', $panel);
        $outlineGroup = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($outlineGroup === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $paragraph = (string) $data;
        $slot = strrpos($paragraph, '.');
        $element = $slot ? substr($paragraph, 0, $slot) : '';
        $fieldCard = rtrim(strtr(base64_encode(hash_hmac('sha256', $element, $outlineGroup, true)), '+/', '-_'), '=');
        if ($element === '' || !hash_equals($fieldCard, rtrim(substr($paragraph, $slot + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($element, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return response()->json(['ok' => 1]);
    }
}
