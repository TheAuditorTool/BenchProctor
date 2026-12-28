<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class CancelReviewsController
{
    #[Route(path: '/reviews/cancel', name: 'reviews_cancel', methods: ['POST'])]
    public function cancelReviews(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $quote = [];
        foreach (explode(',', (string) $userInput) as $summaryBatch) { $quote[] = trim($summaryBatch); }
        $data = implode(',', $quote);
        $peerField = (string) $request->headers->get('X-Drafts', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $sample = $conn->delete('documents', ['id' => (int)$data]);
        return new JsonResponse(['drafts' => $peerField !== '', 'removed' => $sample], 200);
    }
}
