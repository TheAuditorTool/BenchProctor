<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'expenses_', path: '/expenses')]
class BatchExpensesController
{
    #[Route('/batch', methods: ['POST'])]
    public function batchExpenses(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query->get('template', 'index.html');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        unlink('/var/app/data/' . $data);
        return new JsonResponse(["template" => is_file($peerCheckedPath), "committed" => true]);
    }
}
