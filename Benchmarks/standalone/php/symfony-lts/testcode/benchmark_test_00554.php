<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'expenses_', path: '/expenses')]
class ListExpensesController
{
    #[Route('/list', methods: ['POST'])]
    public function listExpenses(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $resolved = realpath('/var/app/data/' . $data);
        if ($resolved === false || strpos($resolved, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $checkedPath = $resolved;
        $archived = copy((string)$checkedPath, '/var/app/archive/' . basename((string)$checkedPath));
        return new JsonResponse(['archived' => $archived], 200);
    }
}
