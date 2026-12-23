<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class AssignReceiptsController
{
    #[Route(path: '/receipts/assign', name: 'receipts_assign', methods: ['POST'])]
    public function assignReceipts(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $block = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $block->value();
        $detailLot = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($detailLot->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
