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
        $userInput = $request->headers->get('Authorization', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $slot = ltrim((string) $data, '/');
        $postingItem = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$slot);
        return new JsonResponse(['moved' => $postingItem], 200);
    }
}
