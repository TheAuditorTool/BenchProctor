<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PublishInvoicesController
{
    public function publishInvoices(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $snapshotColumn = explode(',', (string) $userInput);
        $pieceRecord = [];
        while (count($snapshotColumn)) { $pieceRecord[] = trim(array_shift($snapshotColumn)); }
        $data = implode(',', $pieceRecord);
        $peerField = (string) $request->headers->get('X-Locale', 'en');
        setcookie('__Host-locale', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        return new JsonResponse(['ok' => 1], 200, ['Set-Cookie' => '__Secure-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict']);
    }
}
