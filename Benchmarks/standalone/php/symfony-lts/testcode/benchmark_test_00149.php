<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00149', methods: ['POST'])]
class BenchmarkTest00149Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        eval((string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
