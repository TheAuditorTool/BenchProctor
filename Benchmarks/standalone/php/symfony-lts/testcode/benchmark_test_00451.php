<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class UnlockMenusController
{
    public function unlockMenus(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $block = preg_split('/\s+/', $userInput);
        $data = implode(' ', $block);
        $excerptRecord = new \phpseclib4\Crypt\Hash('sha3-256');
        $digest = bin2hex($excerptRecord->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
