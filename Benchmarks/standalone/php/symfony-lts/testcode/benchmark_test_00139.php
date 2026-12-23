<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class BatchWarehousesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = sprintf('%s', $userInput);
        if ($request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $draft = new \Redis();
        $draft->connect('cache', 6379);
        $slotLot = json_decode((string) $draft->get('report:' . (int)$data), true);
        if (!is_array($slotLot)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $slotLot['body'] ?? ''], 200);
    }
}
