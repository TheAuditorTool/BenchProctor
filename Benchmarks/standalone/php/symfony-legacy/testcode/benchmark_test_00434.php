<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class TallyBadgesController
{
    #[Route(path: '/badges/tally', name: 'badges_tally', methods: ['POST'])]
    public function tallyBadges(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = urldecode($userInput);
        $segment = (string) getenv('PAYLOAD_MAC_KEY');
        [$summaryPart, $quote] = array_pad(explode('.', (string)$data, 2), 2, '');
        if ($segment === '' || !hash_equals(hash_hmac('sha256', $quote, $segment), $summaryPart)) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($quote);
        return new JsonResponse(["committed" => true]);
    }
}
