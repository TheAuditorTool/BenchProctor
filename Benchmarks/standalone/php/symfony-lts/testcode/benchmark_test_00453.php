<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RankProductsController
{
    public function rankProducts(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $part = ['value' => $userInput];
        $data = $part['value'] ?? '';
        $headingPage = realpath('/var/app/data/' . $data);
        if ($headingPage === false || strpos($headingPage, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        file_put_contents((string)$headingPage, 'data');
        return new JsonResponse(["committed" => true]);
    }
}
