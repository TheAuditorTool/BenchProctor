<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/agreements/archive', methods: ['POST'])]
class ArchiveAgreementsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->query->get('locale', 'en');
        setcookie('locale', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->set('Set-Cookie', 'session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return $resp;
    }
}
