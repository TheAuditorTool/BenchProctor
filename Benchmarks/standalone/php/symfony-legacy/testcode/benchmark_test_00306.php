<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'fleets_', path: '/fleets')]
class CloseFleetsController
{
    #[Route('/close', methods: ['POST'])]
    public function closeFleets(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $note = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $note->value();
        $sampleTile = (int) $data;
        $sentence = new \SplFixedArray((int) ($sampleTile * 8));
        return new JsonResponse(['slots' => $sentence->getSize()], 200);
    }
}
