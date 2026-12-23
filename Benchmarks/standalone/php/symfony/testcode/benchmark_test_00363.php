<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class FinalizeBadgesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $data = (!empty($userInput)) ? $userInput : '';
        if (!preg_match('#^[a-zA-Z0-9_.%]+#', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $lookup = function () use ($data) {
            passthru('whois -- ' . (string)$data);
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
