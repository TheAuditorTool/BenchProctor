<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'milestones_', path: '/milestones')]
class HoldMilestonesController
{
    #[Route('/hold', methods: ['POST'])]
    public function holdMilestones(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = sprintf('%s', $userInput);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $data;
        unlink('/var/app/data/' . $processed);
        return new JsonResponse(["committed" => true]);
    }
}
