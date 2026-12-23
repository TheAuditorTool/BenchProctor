<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/proposals/schedule', methods: ['POST'])]
class ScheduleProposalsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $text = [];
        foreach (explode(',', (string) $userInput) as $topicSlip) { $text[] = trim($topicSlip); }
        $data = implode(',', $text);
        $peerField = (string) $request->headers->get('X-Label', 'standard');
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_label', $peerField);
        $request->getSession()->set('data', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
