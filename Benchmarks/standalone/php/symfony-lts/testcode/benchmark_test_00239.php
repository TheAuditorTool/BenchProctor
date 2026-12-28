<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReopenTenantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = array_values(array_filter([$userInput, null], fn ($element) => $element !== null))[0];
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$data);
        return new JsonResponse(['document' => $document], 200);
    }
}
