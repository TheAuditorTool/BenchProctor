<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PauseExpensesController
{
    public function pauseExpenses(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $topic) { $data = $userInput; }
        $peerField = (string) $request->query->get('tag', 'general');
        $quoteSheet = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $field = get_headers((string)$data, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return new JsonResponse(['tag' => $quoteSheet, 'reachable' => $field !== false], 200);
    }
}
