<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeWishlistsController
{
    public function resumeWishlists(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $column) { $data = $userInput; }
        $sectionPiece = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($sectionPiece === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $element = (string) $data;
        $slot = strrpos($element, '.');
        $cell = $slot ? substr($element, 0, $slot) : '';
        $excerptPanel = rtrim(strtr(base64_encode(hash_hmac('sha256', $cell, $sectionPiece, true)), '+/', '-_'), '=');
        if ($cell === '' || !hash_equals($excerptPanel, rtrim(substr($element, $slot + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($cell, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return response()->json(['ok' => 1]);
    }
}
