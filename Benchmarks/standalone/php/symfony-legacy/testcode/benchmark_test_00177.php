<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class LockDevicesController
{
    public function lockDevices(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = vsprintf('%1$s', [$userInput]);
        $portion = (int)$data;
        $pieceColumn = $conn->fetchAssociative('SELECT * FROM users WHERE id = \'' . $portion . '\'');
        return new JsonResponse(['user' => $pieceColumn], 200);
    }
}
