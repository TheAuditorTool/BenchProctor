<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class SplitKitsController
{
    #[Route(path: '/kits/split', name: 'kits_split', methods: ['POST'])]
    public function splitKits(Request $request, Connection $conn)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Region', 'main');
        $passage = $conn->createQueryBuilder()->select('name')->from('regions')->where('code = :code')->setParameter('code', $peerField)->executeQuery()->fetchOne();
        $segmentColumn = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = \'' . $data . '\'');
        return new JsonResponse(['region' => $passage, 'updated' => $segmentColumn], 200);
    }
}
