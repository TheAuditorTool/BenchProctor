<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReserveKitsController
{
    public function reserveKits(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $partner = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $partner->get('v1/status')->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}
