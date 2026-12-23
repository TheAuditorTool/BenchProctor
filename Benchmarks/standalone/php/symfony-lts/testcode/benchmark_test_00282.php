<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SplitQuotesController
{
    #[Route(path: '/quotes/split/{id<.+>}', name: 'quotes_split', methods: ['POST'])]
    public function splitQuotes(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $heading = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($heading === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $noteRow = (string) $data;
        $portion = strrpos($noteRow, '.');
        $entry = $portion ? substr($noteRow, 0, $portion) : '';
        $sentence = rtrim(strtr(base64_encode(hash_hmac('sha256', $entry, $heading, true)), '+/', '-_'), '=');
        if ($entry === '' || !hash_equals($sentence, rtrim(substr($noteRow, $portion + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$entry);
        return new JsonResponse(['document' => $document], 200);
    }
}
