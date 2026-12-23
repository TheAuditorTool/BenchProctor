<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class SummarizeCustomersController
{
    public function summarizeCustomers(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $detail = function ($sectionColumn): string { return trim((string) $sectionColumn); };
        $data = $detail($userInput);
        if (!preg_match('#^[a-zA-Z0-9_.%]+#', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $extent = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $extent);
        $listing = stream_get_contents($extent[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $listing], 200);
    }
}
