<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PlanTripsController
{
    public function planTrips(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $strip = " \t";
        $data = implode("\n", array_map(function (string $fieldPage) use ($strip): string { return rtrim($fieldPage, $strip); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['order' => $peerField, 'result' => $result], 200);
    }
}
