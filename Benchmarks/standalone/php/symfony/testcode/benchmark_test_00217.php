<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class UnlockCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}
