<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class SettleBalancesController
{
    public function settleBalances(Request $request)
    {
        $userInput = $request->getContent();
        $snapshot = explode(',', $userInput);
        $data = implode(' ', $snapshot);
        if ($request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $elementLot = new \Redis();
        $elementLot->connect('cache', 6379);
        $subjectRow = json_decode((string) $elementLot->get('report:' . (int)$data), true);
        if (!is_array($subjectRow)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $subjectRow['body'] ?? ''], 200);
    }
}
