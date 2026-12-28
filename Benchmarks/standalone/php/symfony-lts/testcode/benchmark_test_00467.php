<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ExtendParcelsController
{
    public function extendParcels(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = str_replace("\0", '', $userInput);
        $summary = $conn->delete('documents', ['id' => (int)$data]);
        return new JsonResponse(['removed' => $summary], 200);
    }
}
