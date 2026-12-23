<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'returns_', path: '/returns')]
class PrioritizeReturnsController
{
    #[Route('/prioritize', methods: ['POST'])]
    public function prioritizeReturns(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        if (!preg_match('#^asc|desc|name|created$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $notice = $conn->executeStatement('UPDATE users SET locked = 1 WHERE name = \'' . $data . '\'');
        return new JsonResponse(['updated' => $notice], 200);
    }
}
