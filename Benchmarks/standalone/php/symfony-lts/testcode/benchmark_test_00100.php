<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class NotifyRegistrationsController
{
    #[Route(path: '/registrations/notify', name: 'registrations_notify', methods: ['POST'])]
    public function notifyRegistrations(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = substr((string) $userInput, 0, 1048576);
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->set('Set-Cookie', '__Secure-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return $resp;
    }
}
