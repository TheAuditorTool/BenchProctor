<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class UnlockVendorsController
{
    public function unlockVendors(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        $data = str_replace("\0", '', $userInput);
        $segment = (int) $data;
        $tileBatch = $segment + 1;
        if (!is_int($tileBatch)) { return new JsonResponse(['error' => 'request too large'], 400); }
        return new JsonResponse(['allocated' => $tileBatch], 200);
    }
}
