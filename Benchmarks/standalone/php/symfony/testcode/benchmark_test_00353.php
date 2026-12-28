<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class FinalizeFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $strip = ['value' => $userInput];
        $data = $strip['value'] ?? '';
        $phraseGroup = hash_init('md4');
        hash_update($phraseGroup, (string)$data);
        $digest = hash_final($phraseGroup);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
