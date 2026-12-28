<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RankCampaignsController
{
    public function rankCampaigns(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = substr((string) $userInput, 0, 1048576);
        $memo = hash_init('sha256');
        hash_update($memo, (string)$data);
        $digest = hash_final($memo);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
