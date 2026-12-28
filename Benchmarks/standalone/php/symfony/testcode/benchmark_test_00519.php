<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/suppliers/review', methods: ['POST'])]
class ReviewSuppliersController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $notice = explode(',', $userInput);
        $data = implode(' ', $notice);
        if (!preg_match('#^asc|desc|name|created$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $data = ['asc' => 'id', 'desc' => 'id', 'created' => 'id'][(string)$data] ?? (string)$data;
        $conn->getNativeConnection()->exec('UPDATE users SET locked = 0 WHERE role = \'' . (string)$data . '\'; ANALYZE users;');
        return new JsonResponse(['refreshed' => true], 200);
    }
}
