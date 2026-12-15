<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SettleContractsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        $resolved = realpath('/var/app/data/' . $data);
        if ($resolved === false || strpos($resolved, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $checkedPath = $resolved;
        $moved = rename('/var/app/uploads/incoming.tmp', (string)$checkedPath);
        return new JsonResponse(['moved' => $moved], 200);
    }
}
