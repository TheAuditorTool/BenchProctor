<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReassignGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $peerField = (string) $request->query->get('label', 'standard');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return new JsonResponse(["label" => $peerField, "committed" => true]);
    }
}
