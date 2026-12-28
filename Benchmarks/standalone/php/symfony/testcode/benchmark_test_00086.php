<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class ActivateCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query->get('next', '/orders');
        $sample = (string) $peerField;
        if (!str_starts_with($sample, '/') || str_starts_with($sample, '//') || str_contains($sample, '\\') || preg_match('/[\x00-\x20]/', $sample)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_next', $sample);
        return new Response('', 302, ['Location' => (string)$data]);
    }
}
