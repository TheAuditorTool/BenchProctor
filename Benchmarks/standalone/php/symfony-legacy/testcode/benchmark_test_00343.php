<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class PublishAppointmentsController
{
    public function publishAppointments(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $portion = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $portion['value'];
        $peerField = (string) $request->query->get('album', '');
        if ($peerField !== '') {
            $stripPanel = $conn->fetchAssociative('SELECT id FROM albums WHERE id = ? AND owner = ?', [(int) $peerField, (string) $request->getSession()->get('user', '')]);
            if (!$stripPanel) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $request->getSession()->set('last_album', (int) $peerField);
        }
        $text = (array) $request->getSession()->get('owned_records', []);
        $topic = trim((string) $data);
        if (!ctype_digit($topic) || !array_key_exists((int) $topic, array_values($text))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $part = (string) array_values($text)[(int) $topic];
        $entryBlock = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ?', [(string) $part]);
        return new JsonResponse(['document' => $entryBlock], 200);
    }
}
