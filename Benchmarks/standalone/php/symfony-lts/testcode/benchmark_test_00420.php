<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/shifts/summarize', methods: ['POST'])]
class SummarizeShiftsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Region', 'main');
        $page = $conn->createQueryBuilder()->select('name')->from('regions')->where('code = :code')->setParameter('code', $peerField)->executeQuery()->fetchOne();
        $summaryBatch = $conn->update('users', ['locked' => 1], ['id' => $data]);
        return new JsonResponse(['region' => $page, 'updated' => $summaryBatch], 200);
    }
}
