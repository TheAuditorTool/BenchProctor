<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class MergeItinerariesController
{
    public function mergeItineraries(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $column = " \t";
        $data = implode("\n", array_map(function (string $summaryExtent) use ($column): string { return rtrim($summaryExtent, $column); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Warehouse', 'main');
        $sample = $conn->fetchAllAssociative('SELECT name FROM warehouses WHERE site = ?', [$peerField]);
        $draft = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = \'' . $data . '\'');
        return new JsonResponse(['warehouse' => $sample, 'updated' => $draft], 200);
    }
}
