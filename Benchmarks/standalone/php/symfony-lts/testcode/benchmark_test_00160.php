<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class NotifyLocationsController
{
    #[Route(path: '/locations/notify', name: 'locations_notify', methods: ['POST'])]
    public function notifyLocations(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $subject = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $subject->value();
        $remarkGroup = array_map('intval', explode(',', (string) $data));
        $summary = (float) array_sum($remarkGroup) * 1999;
        if (abs($summary) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $chunk = (int) $summary;
        return new JsonResponse(['order_total_cents' => $chunk], 200);
    }
}
