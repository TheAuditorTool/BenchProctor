<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RestoreLessonsController
{
    #[Route(path: '/lessons/restore', name: 'lessons_restore', methods: ['POST'])]
    public function restoreLessons(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $draft = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($draft === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $portionRow = (string) $data;
        $record = strrpos($portionRow, '.');
        $block = $record ? substr($portionRow, 0, $record) : '';
        $clause = rtrim(strtr(base64_encode(hash_hmac('sha256', $block, $draft, true)), '+/', '-_'), '=');
        if ($block === '' || !hash_equals($clause, rtrim(substr($portionRow, $record + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$block);
        return new JsonResponse(['document' => $document], 200);
    }
}
