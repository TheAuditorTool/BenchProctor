<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class HoldFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        putenv('TENANT_DISPLAY_NAME=' . (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
