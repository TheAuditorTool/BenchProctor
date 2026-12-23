<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ShowProductsController
{
    public function showProducts(Request $request)
    {
        $userInput = $request->getContent();
        $chunk = ['value' => $userInput];
        $data = $chunk['value'] ?? '';
        $rows = (int) $data;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
