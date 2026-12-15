<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class SplitPromotionsController
{
    #[Route(path: '/promotions/split', name: 'promotions_split', methods: ['POST'])]
    public function splitPromotions(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = substr((string) $userInput, 0, 1048576);
        $document = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ? AND owner = ?', [(string) $data, $request->getSession()->get('user', '')]);
        return new JsonResponse(['document' => $document], 200);
    }
}
