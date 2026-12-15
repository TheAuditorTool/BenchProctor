<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class HoldCategoriesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $document = json_decode((string)$data, true);
        return new JsonResponse(['document' => $document], 200);
    }
}
