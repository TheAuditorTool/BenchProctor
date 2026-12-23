<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'timesheets_', path: '/timesheets')]
class RestoreTimesheetsController
{
    #[Route('/restore', methods: ['POST'])]
    public function restoreTimesheets(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $summary = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($summary) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $quoteRecord = str_replace('../', '', (string) $data);
        $slot = '/var/app/data/' . (string)$quoteRecord;
        if (!is_file($slot) || !is_readable($slot)) { return new JsonResponse(['error' => 'not found'], 404); }
        $heading = fopen($slot, 'rb');
        $content = (string) stream_get_contents($heading, 65536);
        fclose($heading);
        return new JsonResponse(['content' => $content], 200);
    }
}
