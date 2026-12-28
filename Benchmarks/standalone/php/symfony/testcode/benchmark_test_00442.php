<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class ConfirmRewardsController
{
    #[Route(path: '/rewards/confirm', name: 'rewards_confirm', methods: ['POST'])]
    public function confirmRewards(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = sprintf('%s', $userInput);
        $fragment = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($fragment === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $listingEntry = (string) $data;
        $panel = strrpos($listingEntry, '.');
        $paragraphItem = $panel ? substr($listingEntry, 0, $panel) : '';
        $chunkTile = rtrim(strtr(base64_encode(hash_hmac('sha256', $paragraphItem, $fragment, true)), '+/', '-_'), '=');
        if ($paragraphItem === '' || !hash_equals($chunkTile, rtrim(substr($listingEntry, $panel + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($paragraphItem);
        return new JsonResponse(["committed" => true]);
    }
}
