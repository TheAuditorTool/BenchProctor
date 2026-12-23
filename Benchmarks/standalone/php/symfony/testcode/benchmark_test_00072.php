<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class AssignMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $extent = function ($panelLot): string { return trim((string) $panelLot); };
        $data = $extent($userInput);
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $detail = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $detail);
        $block = stream_get_contents($detail[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $block], 200);
    }
}
