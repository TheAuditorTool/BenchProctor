<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PriceFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $summary = ['value' => $userInput];
        $data = $summary['value'] ?? '';
        $extentPage = hash_init('sha3-256');
        hash_update($extentPage, (string)$data);
        $digest = hash_final($extentPage);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
