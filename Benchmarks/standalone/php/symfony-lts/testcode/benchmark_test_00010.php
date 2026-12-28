<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/units/settle', methods: ['POST'])]
class SettleUnitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = vsprintf('%1$s', [$userInput]);
        $strip = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($strip === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $clausePiece = (string) $data;
        $pageBatch = strrpos($clausePiece, '.');
        $draftField = $pageBatch ? substr($clausePiece, 0, $pageBatch) : '';
        $noteBlock = rtrim(strtr(base64_encode(hash_hmac('sha256', $draftField, $strip, true)), '+/', '-_'), '=');
        if ($draftField === '' || !hash_equals($noteBlock, rtrim(substr($clausePiece, $pageBatch + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($draftField, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return new JsonResponse(["committed" => true]);
    }
}
