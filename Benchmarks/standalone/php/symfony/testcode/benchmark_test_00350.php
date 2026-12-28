<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PauseBalancesController
{
    public function pauseBalances(Request $request)
    {
        $userInput = $request->getContent();
        $remarkLeaf = explode(',', (string) $userInput);
        $panelLeaf = [];
        while (count($remarkLeaf)) { $panelLeaf[] = trim(array_shift($remarkLeaf)); }
        $data = implode(',', $panelLeaf);
        json_decode($data, true);
        return new JsonResponse(["committed" => true]);
    }
}
