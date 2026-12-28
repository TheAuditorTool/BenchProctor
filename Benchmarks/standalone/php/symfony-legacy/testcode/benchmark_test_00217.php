<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class DuplicatePaymentsController
{
    #[Route(path: '/payments/duplicate', name: 'payments_duplicate', methods: ['POST'])]
    public function duplicatePayments(Request $request)
    {
        $userInput = $request->getContent();
        $snapshot = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $snapshot->value();
        $peerField = (string) $request->query->get('compact', 'yes');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['compact' => $peerParsedBool, 'result' => $result], 200);
    }
}
