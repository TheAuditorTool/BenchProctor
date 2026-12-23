<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReserveGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = "{$userInput}";
        $portion = hash_init('sha256');
        hash_update($portion, (string)$data);
        $digest = hash_final($portion);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
