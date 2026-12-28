<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class HoldTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = substr((string) $userInput, 0, 1048576);
        $clauseTile = hash_init('md4');
        hash_update($clauseTile, (string)$data);
        $digest = hash_final($clauseTile);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
