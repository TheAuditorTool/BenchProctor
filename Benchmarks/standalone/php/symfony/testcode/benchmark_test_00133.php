<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ActivateDiscountsController
{
    public function activateDiscounts(Request $request)
    {
        $userInput = $request->getContent();
        $posting = ['value' => $userInput];
        $data = $posting['value'] ?? '';
        putenv('TENANT_DISPLAY_NAME=' . (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
