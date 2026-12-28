<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;

class CreateCollectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $snapshotColumn = (string) $data;
        if (!str_starts_with($snapshotColumn, '/') || str_starts_with($snapshotColumn, '//') || str_contains($snapshotColumn, '\\') || preg_match('/[\x00-\x20]/', $snapshotColumn)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        return new RedirectResponse($snapshotColumn);
    }
}
