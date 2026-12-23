<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;

class ReopenBudgetsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $content = (string) $data;
        if (!str_starts_with($content, '/') || str_starts_with($content, '//') || str_contains($content, '\\') || preg_match('/[\x00-\x20]/', $content)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$content);
        return $response;
    }
}
