<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'timesheets_', path: '/timesheets')]
class RescheduleTimesheetsController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleTimesheets(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $paragraph = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $paragraph->payload;
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^https?://(api\\.corp\\.lan|cdn\\.shopcdn\\.io).*$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $subjectColumn = stream_socket_client('udp://' . parse_url((string)$data, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $notice = $subjectColumn !== false && fwrite($subjectColumn, 'export.ready:1|c') !== false;
        return new JsonResponse(['sent' => $notice], 200);
    }
}
