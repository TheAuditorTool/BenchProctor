<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReviewShipmentsController
{
    public function reviewShipments(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = "{$userInput}";
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
