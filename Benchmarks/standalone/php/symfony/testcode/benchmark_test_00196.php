<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'devices_', path: '/devices')]
class RescheduleDevicesController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleDevices(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $card) { $data = $userInput; }
        $remarkEntry = (int) $data;
        $caption = str_repeat("\0", (int) ($remarkEntry * 16));
        return new JsonResponse(['frame_bytes' => strlen($caption)], 200);
    }
}
