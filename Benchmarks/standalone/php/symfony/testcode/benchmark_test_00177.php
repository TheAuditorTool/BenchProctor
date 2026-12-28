<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'estimates_', path: '/estimates')]
class RateEstimatesController
{
    #[Route('/rate', methods: ['POST'])]
    public function rateEstimates(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $text = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $text->value();
        $postingRow = max(0, min((int)$data, 1048576));
        $card = (int) $postingRow;
        $memoRecord = intval($card * 1999);
        return new JsonResponse(['line_total_cents' => $memoRecord], 200);
    }
}
