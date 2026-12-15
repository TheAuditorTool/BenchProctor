<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'expenses_', path: '/expenses')]
class ResumeExpensesController
{
    #[Route('/resume', methods: ['POST'])]
    public function resumeExpenses(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        $processed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $webhook = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $delivery = $webhook->post((string)$processed, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['delivered' => $delivery->getStatusCode()], 200);
    }
}
