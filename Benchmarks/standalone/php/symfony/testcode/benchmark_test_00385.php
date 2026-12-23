<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/shipments/track', methods: ['POST'])]
class TrackShipmentsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $column = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($column) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $excerptTile = (array) $request->getSession()->get('owned_records', []);
        $outline = trim((string) $data);
        if (!ctype_digit($outline) || !array_key_exists((int) $outline, array_values($excerptTile))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $remark = (string) array_values($excerptTile)[(int) $outline];
        $document = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ?', [(string) $remark]);
        return new JsonResponse(['document' => $document], 200);
    }
}
