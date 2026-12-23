<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/accounts/create', methods: ['POST'])]
class CreateAccountsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $peerField = (string) $request->query->get('hidden', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $sentence = (array) $request->getSession()->get('owned_records', []);
        $headingStrip = trim((string) $data);
        if (!ctype_digit($headingStrip) || !array_key_exists((int) $headingStrip, array_values($sentence))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $detail = (string) array_values($sentence)[(int) $headingStrip];
        $archived = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$detail]);
        return new JsonResponse(['hidden' => $peerField !== '', 'archived' => $archived], 200);
    }
}
