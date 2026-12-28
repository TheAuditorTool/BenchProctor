<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'reviews_', path: '/reviews')]
class UnlockReviewsController
{
    #[Route('/unlock', methods: ['POST'])]
    public function unlockReviews(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->query->get('reason', 'none');
        $sample = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$peerField);
        $pageCard = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$pageCard . "\n", FILE_APPEND);
        return new JsonResponse(["reason" => $sample, "committed" => true]);
    }
}
