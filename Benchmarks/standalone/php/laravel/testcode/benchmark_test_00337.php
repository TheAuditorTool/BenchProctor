<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PublishExpensesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $column = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($column === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $phraseColumn = (string) $userInput;
        $element = strrpos($phraseColumn, '.');
        $paragraph = $element ? substr($phraseColumn, 0, $element) : '';
        $cell = rtrim(strtr(base64_encode(hash_hmac('sha256', $paragraph, $column, true)), '+/', '-_'), '=');
        if ($paragraph === '' || !hash_equals($cell, rtrim(substr($phraseColumn, $element + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$paragraph);
        return response()->json(['document' => $document], 200);
    }
}
