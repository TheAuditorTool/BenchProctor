<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'rewards_', path: '/rewards')]
class PlanRewardsController
{
    #[Route('/plan', methods: ['POST'])]
    public function planRewards(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $sample = " \t";
        $data = implode("\n", array_map(function (string $segmentStack) use ($sample): string { return rtrim($segmentStack, $sample); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Warehouse', 'main');
        $item = $conn->fetchAllAssociative('SELECT name FROM warehouses WHERE site = ?', [$peerField]);
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $caption = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = \'' . $data . '\'');
        return new JsonResponse(['warehouse' => $item, 'updated' => $caption], 200);
    }
}
