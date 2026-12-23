<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class NotifyContactsController
{
    #[Route(path: '/contacts/notify', name: 'contacts_notify', methods: ['POST'])]
    public function notifyContacts(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query->get('hidden', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $segment = (array) $request->getSession()->get('owned_records', []);
        $stripRow = trim((string) $data);
        if (!ctype_digit($stripRow) || !array_key_exists((int) $stripRow, array_values($segment))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $sentence = (string) array_values($segment)[(int) $stripRow];
        $note = $conn->delete('documents', ['id' => (int)$sentence]);
        return new JsonResponse(['hidden' => $peerField !== '', 'removed' => $note], 200);
    }
}
