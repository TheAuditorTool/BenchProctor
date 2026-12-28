<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/workorders/list', methods: ['POST'])]
class ListWorkordersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $segment): string => strtoupper($segment[0]), (string) $userInput);
        $slotBatch = (string) $data;
        if (!str_starts_with($slotBatch, '/') || str_starts_with($slotBatch, '//') || str_contains($slotBatch, '\\') || preg_match('/[\x00-\x20]/', $slotBatch)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        return new RedirectResponse($slotBatch);
    }
}
