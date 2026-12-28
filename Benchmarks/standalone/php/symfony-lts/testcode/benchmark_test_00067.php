<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'subscriptions_', path: '/subscriptions')]
class ApproveSubscriptionsController
{
    #[Route('/approve', methods: ['POST'])]
    public function approveSubscriptions(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        preg_match('/\A(.*)\z/s', (string) $userInput, $sample);
        $data = $sample[1];
        $outlineColumn = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($outlineColumn->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
