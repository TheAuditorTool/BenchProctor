<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class ReopenPickupsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $data;
        $whois = popen('whois -- ' . (string)$processed, 'r');
        $record = stream_get_contents($whois);
        pclose($whois);
        return new JsonResponse(['record' => $record], 200);
    }
}
