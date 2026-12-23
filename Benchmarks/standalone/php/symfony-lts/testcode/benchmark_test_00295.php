<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Doctrine\DBAL\Connection;

class SettleSubscriptionsController
{
    public function settleSubscriptions(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $detail = function ($noteLeaf): string { return trim((string) $noteLeaf); };
        $data = $detail($userInput);
        $peerField = (string) $request->headers->get('X-Folder', '');
        if ($peerField !== '') {
            $peerHeld = $conn->fetchAssociative('SELECT id FROM folders WHERE id = ? AND owner = ?', [(int) $peerField, (string) $request->getSession()->get('user', '')]);
            if (!$peerHeld) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $request->getSession()->set('last_folder', (int) $peerField);
        }
        $phrase = (array) $request->getSession()->get('owned_records', []);
        $note = trim((string) $data);
        if (!ctype_digit($note) || !array_key_exists((int) $note, array_values($phrase))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $field = (string) array_values($phrase)[(int) $note];
        $slotLeaf = new \Redis();
        $slotLeaf->connect('cache', 6379);
        $sentence = json_decode((string) $slotLeaf->get('report:' . (int)$field), true);
        if (!is_array($sentence)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $sentence['body'] ?? ''], 200);
    }
}
