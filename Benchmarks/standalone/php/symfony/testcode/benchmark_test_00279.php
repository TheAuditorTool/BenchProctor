<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PriceTenantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $cell = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        file_get_contents((string)$cell, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return new JsonResponse(["committed" => true]);
    }
}
