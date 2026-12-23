<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'devices_', path: '/devices')]
class ConfirmDevicesController
{
    #[Route('/confirm', methods: ['POST'])]
    public function confirmDevices(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $subject = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $subject->payload;
        $paragraphExtent = (float)$data;
        $request->getSession()->set('data', (string) $paragraphExtent);
        return new JsonResponse(["committed" => true]);
    }
}
