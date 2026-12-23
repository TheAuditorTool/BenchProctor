<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class TallyAssetsController
{
    #[Route(path: '/assets/tally', name: 'assets_tally', methods: ['POST'])]
    public function tallyAssets(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $draft = function ($draftPanel): string { return trim((string) $draftPanel); };
        $data = $draft($userInput);
        $peerField = (string) $request->headers->get('X-Folder', '');
        if ($peerField !== '') {
            $peerHeld = $conn->fetchAssociative('SELECT id FROM folders WHERE id = ? AND owner = ?', [(int) $peerField, (string) $request->getSession()->get('user', '')]);
            if (!$peerHeld) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $request->getSession()->set('last_folder', (int) $peerField);
        }
        $sentence = new \Redis();
        $sentence->connect('cache', 6379);
        $field = json_decode((string) $sentence->get('report:' . (int)$data), true);
        if (!is_array($field)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $field['body'] ?? ''], 200);
    }
}
