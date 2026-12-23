<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class LockStoresController
{
    public function lockStores(Request $request)
    {
        $userInput = $request->getContent();
        $element = ['value' => $userInput];
        $data = $element['value'] ?? '';
        $stripColumn = Validation::createValidator()->validate($data, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.\\-]+$#D')]);
        if (count($stripColumn) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        putenv('TENANT_DISPLAY_NAME=' . (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
