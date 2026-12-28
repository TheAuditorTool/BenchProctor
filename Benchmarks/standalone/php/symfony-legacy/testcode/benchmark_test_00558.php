<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class CreateBadgesController
{
    public function createBadges(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = base64_decode($userInput);
        $draft = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = ?', [$data]);
        return new JsonResponse(['updated' => $draft], 200);
    }
}
