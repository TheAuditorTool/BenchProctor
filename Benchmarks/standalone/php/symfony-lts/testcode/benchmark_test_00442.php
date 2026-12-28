<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RankProposalsController
{
    public function rankProposals(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = sprintf('%s', $userInput);
        $page = $request->getSession()->getFlashBag();
        $page->add('last_note', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
