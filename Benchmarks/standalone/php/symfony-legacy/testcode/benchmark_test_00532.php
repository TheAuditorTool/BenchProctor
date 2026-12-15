<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'subscriptions_', path: '/subscriptions')]
class RateSubscriptionsController
{
    #[Route('/rate', methods: ['POST'])]
    public function rateSubscriptions(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $user = $conn->fetchAssociative('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return new JsonResponse(['user' => $user], 200);
    }
}
