<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ListBatchesController
{
    #[Route(path: '/batches/list', name: 'batches_list', methods: ['POST'])]
    public function listBatches(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->query->get('locale', 'en');
        setcookie('__Secure-locale', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        return new JsonResponse(['ok' => 1], 200, ['Set-Cookie' => 'session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict']);
    }
}
