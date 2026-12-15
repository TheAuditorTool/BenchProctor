<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ScheduleItinerariesController
{
    #[Route(path: '/itineraries/schedule', name: 'itineraries_schedule', methods: ['POST'])]
    public function scheduleItineraries(Request $request)
    {
        $userInput = $request->getContent();
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $_coerced = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $parsedBool = $_coerced;
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$parsedBool . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
