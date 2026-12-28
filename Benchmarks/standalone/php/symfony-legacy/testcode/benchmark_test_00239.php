<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ResumeCoursesController
{
    public function resumeCourses(Request $request, Connection $conn)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $sample = " \t";
        $data = implode("\n", array_map(function (string $sentenceLeaf) use ($sample): string { return rtrim($sentenceLeaf, $sample); }, explode("\n", (string) $userInput)));
        $snapshot = random_bytes(16);
        $token = bin2hex($snapshot);
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
