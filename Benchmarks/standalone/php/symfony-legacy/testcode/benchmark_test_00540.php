<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/batches/create', methods: ['POST'])]
class CreateBatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $paragraph = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($paragraph) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $phraseTile = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($phraseTile === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $subjectBlock = (string) $data;
        $elementLeaf = strrpos($subjectBlock, '.');
        $elementRow = $elementLeaf ? substr($subjectBlock, 0, $elementLeaf) : '';
        $entryLine = rtrim(strtr(base64_encode(hash_hmac('sha256', $elementRow, $phraseTile, true)), '+/', '-_'), '=');
        if ($elementRow === '' || !hash_equals($entryLine, rtrim(substr($subjectBlock, $elementLeaf + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($elementRow);
        return new JsonResponse(["committed" => true]);
    }
}
