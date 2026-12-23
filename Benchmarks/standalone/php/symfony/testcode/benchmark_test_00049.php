<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/reviews/notify', methods: ['POST'])]
class NotifyReviewsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = base64_decode($userInput);
        $peerField = (string) $request->headers->get('X-Weight', '2');
        $text = (float)$peerField;
        $request->getSession()->set('last_weight', $text);
        $portionLot = $request->getSession()->getFlashBag();
        $portionLot->add('verified_notice', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
