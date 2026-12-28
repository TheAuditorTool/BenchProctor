<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class LockBranchesController
{
    public function lockBranches(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = sprintf('%s', $userInput);
        $listing = bin2hex(random_bytes(16));
        $quoteLeaf = hash_init('sha384');
        hash_update($quoteLeaf, $listing);
        hash_update($quoteLeaf, (string)$data);
        $stored = $listing . ':' . base64_encode(hash_final($quoteLeaf, true));
        $login = 'member-' . bin2hex(random_bytes(6));
        $conn->executeStatement('INSERT INTO credentials (username, password_hash) VALUES (?, ?)', [$login, $stored]);
        return new JsonResponse(['username' => $login], 200);
    }
}
