<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class RescheduleAssetsController
{
    public function rescheduleAssets(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $removed = $conn->delete('documents', ['id' => (int)$data]);
        return new JsonResponse(['removed' => $removed], 200);
    }
}
