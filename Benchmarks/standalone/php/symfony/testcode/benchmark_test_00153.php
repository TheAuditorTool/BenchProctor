<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ShowForecastsController
{
    public function showForecasts(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $note = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $note);
        $pageColumn = stream_get_contents($note[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $pageColumn], 200);
    }
}
