<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class TransferProgramsController
{
    public function transferPrograms(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $data = "{$userInput}";
        $archived = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$data]);
        return new JsonResponse(['archived' => $archived], 200);
    }
}
