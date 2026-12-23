<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/reservations/split', methods: ['POST'])]
class SplitReservationsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $peerField = (string) $request->query->get('ratio', '0.5');
        $notice = (float)$peerField;
        $request->getSession()->set('last_ratio', $notice);
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$userInput . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
