<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class RateBalancesController
{
    #[Route(path: '/balances/rate', name: 'balances_rate', methods: ['POST'])]
    public function rateBalances(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $postingPiece = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$postingPiece . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}
