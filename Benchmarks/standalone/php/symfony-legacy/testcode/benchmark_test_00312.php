<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class SummarizePrescriptionsController
{
    public function summarizePrescriptions(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->headers->get('X-Next', 'home');
        $heading = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $segmentRow = $heading[(string) $peerField] ?? '/';
        $request->getSession()->set('last_next', $segmentRow);
        $pieceRecord = (string) $data;
        if (!str_starts_with($pieceRecord, '/') || str_starts_with($pieceRecord, '//') || str_contains($pieceRecord, '\\') || preg_match('/[\x00-\x20]/', $pieceRecord)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$pieceRecord);
        return $response;
    }
}
