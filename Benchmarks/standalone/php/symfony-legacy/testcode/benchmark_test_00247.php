<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReconcileCreditsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $portion = function ($summaryPart): string { return trim((string) $summaryPart); };
        $data = $portion($userInput);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $column = function () use ($data) {
            echo '<div class="comment">' . $data . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($column, 200, ['Content-Type' => 'text/html']);
    }
}
