<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PrioritizeExpensesController
{
    public function prioritizeExpenses(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $snapshotTile = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $snapshotTile);
        $blockSheet = stream_get_contents($snapshotTile[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $blockSheet], 200);
    }
}
