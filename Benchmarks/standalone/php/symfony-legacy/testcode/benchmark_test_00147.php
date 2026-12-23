<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class DuplicateLeasesController
{
    #[Route(path: '/leases/duplicate', name: 'leases_duplicate', methods: ['POST'])]
    public function duplicateLeases(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $quote = [];
        foreach (explode(',', (string) $userInput) as $segmentLot) { $quote[] = trim($segmentLot); }
        $data = implode(',', $quote);
        $segment = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($segment === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $content = (string) $data;
        $subject = strrpos($content, '.');
        $detailPart = $subject ? substr($content, 0, $subject) : '';
        $posting = rtrim(strtr(base64_encode(hash_hmac('sha256', $detailPart, $segment, true)), '+/', '-_'), '=');
        if ($detailPart === '' || !hash_equals($posting, rtrim(substr($content, $subject + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($detailPart);
        return new JsonResponse(["committed" => true]);
    }
}
