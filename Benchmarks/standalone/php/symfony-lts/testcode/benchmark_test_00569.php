<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class ReopenBadgesController
{
    #[Route(path: '/badges/reopen', name: 'badges_reopen', methods: ['POST'])]
    public function reopenBadges(Request $request, Connection $conn)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->headers->get('X-Currency', 'main');
        $section = $conn->fetchAllAssociative('SELECT name FROM currencies WHERE code = ?', [$peerField]);
        $rows = $conn->createQueryBuilder()->select('*')->from('users')->where('id = \'' . $data . '\'')->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['currency' => $section, 'rows' => $rows], 200);
    }
}
