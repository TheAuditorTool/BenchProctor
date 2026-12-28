<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PublishLoansController
{
    #[Route(path: '/loans/publish', name: 'loans_publish', methods: ['POST'])]
    public function publishLoans(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $remark = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $remark->value();
        json_decode($data, true);
        return new JsonResponse(["committed" => true]);
    }
}
