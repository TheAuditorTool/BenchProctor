<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class RateAccountsController
{
    public function rateAccounts(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $section = [];
        foreach (explode(',', (string) $userInput) as $segmentCard) { $section[] = trim($segmentCard); }
        $data = implode(',', $section);
        $peerField = (string) $request->headers->get('X-Drafts', '');
        if ($peerField !== '' && $request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $sheet = (array) $request->getSession()->get('owned_records', []);
        $caption = trim((string) $data);
        if (!ctype_digit($caption) || !array_key_exists((int) $caption, array_values($sheet))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $remarkPanel = (string) array_values($sheet)[(int) $caption];
        $tileLeaf = $conn->delete('documents', ['id' => (int)$remarkPanel]);
        return new JsonResponse(['drafts' => $peerField !== '', 'removed' => $tileLeaf], 200);
    }
}
