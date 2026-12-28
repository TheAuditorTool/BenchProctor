<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/positions/rank', methods: ['POST'])]
class RankPositionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $paragraphExtent = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($paragraphExtent === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $pageLeaf = (string) $data;
        $textTile = strrpos($pageLeaf, '.');
        $detailBatch = $textTile ? substr($pageLeaf, 0, $textTile) : '';
        $sectionLeaf = rtrim(strtr(base64_encode(hash_hmac('sha256', $detailBatch, $paragraphExtent, true)), '+/', '-_'), '=');
        if ($detailBatch === '' || !hash_equals($sectionLeaf, rtrim(substr($pageLeaf, $textTile + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$detailBatch);
        return new JsonResponse(['document' => $document], 200);
    }
}
