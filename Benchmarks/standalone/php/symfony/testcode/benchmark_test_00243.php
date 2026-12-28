<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'parcels_', path: '/parcels')]
class SubmitParcelsController
{
    #[Route('/submit', methods: ['POST'])]
    public function submitParcels(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $fragment = preg_split('/\s+/', $userInput);
        $data = implode(' ', $fragment);
        $memoLine = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($memoLine === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $paragraphGroup = (string) $data;
        $clauseSlip = strrpos($paragraphGroup, '.');
        $pageRecord = $clauseSlip ? substr($paragraphGroup, 0, $clauseSlip) : '';
        $passageRecord = rtrim(strtr(base64_encode(hash_hmac('sha256', $pageRecord, $memoLine, true)), '+/', '-_'), '=');
        if ($pageRecord === '' || !hash_equals($passageRecord, rtrim(substr($paragraphGroup, $clauseSlip + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($pageRecord, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return new JsonResponse(["committed" => true]);
    }
}
