<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'clinics_', path: '/clinics')]
class SuspendClinicsController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendClinics(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $snapshot = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $snapshot->value();
        $fragmentSheet = realpath('/var/app/data/' . $data);
        if ($fragmentSheet === false || strpos($fragmentSheet, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        unlink((string)$fragmentSheet);
        return new JsonResponse(["committed" => true]);
    }
}
