<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/agreements/list', methods: ['POST'])]
class ListAgreementsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $listing = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($listing) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $rowRecord = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($rowRecord === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $paragraph = (string) $data;
        $clauseTile = strrpos($paragraph, '.');
        $listingPanel = $clauseTile ? substr($paragraph, 0, $clauseTile) : '';
        $slotItem = rtrim(strtr(base64_encode(hash_hmac('sha256', $listingPanel, $rowRecord, true)), '+/', '-_'), '=');
        if ($listingPanel === '' || !hash_equals($slotItem, rtrim(substr($paragraph, $clauseTile + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($listingPanel);
        return new JsonResponse(["committed" => true]);
    }
}
