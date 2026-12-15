<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'categories_', path: '/categories')]
class ScheduleCategoriesController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleCategories(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = substr((string) $userInput, 0, 1048576);
        $sessionCookie = \Symfony\Component\HttpFoundation\Cookie::fromString('session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie($sessionCookie);
        return $resp;
    }
}
