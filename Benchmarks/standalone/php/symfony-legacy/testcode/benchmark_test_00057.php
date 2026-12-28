<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ApproveAssetsController
{
    public function approveAssets(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $content = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $content->payload;
        $topicLine = (int) $data;
        $cell = $topicLine + 1;
        if (!is_int($cell)) { return new JsonResponse(['error' => 'request too large'], 400); }
        return new JsonResponse(['allocated' => $cell], 200);
    }
}
