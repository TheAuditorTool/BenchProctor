<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class TallyPortfoliosController
{
    #[Route(path: '/portfolios/tally', name: 'portfolios_tally', methods: ['POST'])]
    public function tallyPortfolios(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $removed = $conn->delete('documents', ['id' => (int)$data]);
        return new JsonResponse(['removed' => $removed], 200);
    }
}
