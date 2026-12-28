<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class BatchInstallmentsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        $memoLine = explode(',', $userInput);
        $data = implode(' ', $memoLine);
        if ($request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $fragmentGroup = $conn->delete('documents', ['id' => (int)$data]);
        return new JsonResponse(['removed' => $fragmentGroup], 200);
    }
}
