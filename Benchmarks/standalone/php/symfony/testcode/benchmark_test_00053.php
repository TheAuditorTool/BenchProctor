<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/assets/pin', methods: ['POST'])]
class PinAssetsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        $note = explode(',', (string) $userInput);
        $headingItem = [];
        while (count($note)) { $headingItem[] = trim(array_shift($note)); }
        $data = implode(',', $headingItem);
        $peerField = (string) $request->query->get('locale', 'en');
        setcookie('__Secure-locale', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        setcookie('session', (string)$data, ['expires' => 0, 'path' => '/', 'secure' => false, 'httponly' => true, 'samesite' => 'Strict']);
        return new JsonResponse(['ok' => 1], 200);
    }
}
