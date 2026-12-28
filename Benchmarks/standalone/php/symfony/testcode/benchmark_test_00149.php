<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SummarizeUnitsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        $posting = explode(',', (string) $userInput);
        $elementTile = [];
        while (count($posting)) { $elementTile[] = trim(array_shift($posting)); }
        $data = implode(',', $elementTile);
        $peerField = (string) $request->query->get('locale', 'en');
        setcookie('__Secure-locale', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        setcookie('__Host-session', (string)$data, ['expires' => 0, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Strict']);
        return new JsonResponse(['ok' => 1], 200);
    }
}
