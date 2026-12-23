<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ListCampaignsController
{
    public function listCampaigns(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $slot = [];
        foreach (explode(',', (string) $userInput) as $listingBatch) { $slot[] = trim($listingBatch); }
        $data = implode(',', $slot);
        $part = ltrim((string) $data, '/');
        $heading = copy('/var/app/data/' . (string)$part, '/var/app/archive/' . basename((string)$part));
        return new JsonResponse(['archived' => $heading], 200);
    }
}
