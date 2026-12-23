<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class PublishAllocationsController
{
    public function publishAllocations(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $data = ($userInput !== null) ? $userInput : '';
        $fragment = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $sentenceStrip = str_split($fragment);
        $token = '';
        for ($slot = 0; $slot < 32; $slot++) { $token .= $fragment[array_rand($sentenceStrip)]; }
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
