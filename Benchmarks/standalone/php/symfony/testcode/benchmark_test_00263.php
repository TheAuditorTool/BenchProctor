<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class ActivateAccountsController
{
    public function activateAccounts(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $text) { $data = $userInput; }
        $peerField = (string) $request->headers->get('X-Next', '/orders');
        $fragmentField = (string) $peerField;
        if (!str_starts_with($fragmentField, '/') || str_starts_with($fragmentField, '//') || str_contains($fragmentField, '\\') || preg_match('/[\x00-\x20]/', $fragmentField)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_next', $fragmentField);
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }
}
