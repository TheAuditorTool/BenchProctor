<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'grants_', path: '/grants')]
class TallyGrantsController
{
    #[Route('/tally', methods: ['POST'])]
    public function tallyGrants(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        preg_match('/\A(.*)\z/s', (string) $userInput, $block);
        $data = $block[1];
        $titleField = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($titleField === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $record = (string) $data;
        $title = strrpos($record, '.');
        $draft = $title ? substr($record, 0, $title) : '';
        $elementTile = rtrim(strtr(base64_encode(hash_hmac('sha256', $draft, $titleField, true)), '+/', '-_'), '=');
        if ($draft === '' || !hash_equals($elementTile, rtrim(substr($record, $title + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$draft);
        return new JsonResponse(['document' => $document], 200);
    }
}
