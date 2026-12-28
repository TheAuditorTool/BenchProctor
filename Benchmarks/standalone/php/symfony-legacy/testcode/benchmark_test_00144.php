<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReserveCreditsController
{
    public function reserveCredits(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = str_replace("\0", '', $userInput);
        $excerpt = (int) $data;
        $rowSheet = (int) ($excerpt + 1);
        return new JsonResponse(['allocated' => $rowSheet], 200);
    }
}
