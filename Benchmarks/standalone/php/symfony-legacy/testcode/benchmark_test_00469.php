<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ResumeCouponsController
{
    public function resumeCoupons(Request $request)
    {
        $userInput = $request->request->get('field', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $summary);
        $data = $summary[1];
        $outlineBlock = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $part = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $strip = $part->send($outlineBlock);
        return new JsonResponse(['status' => $strip->getStatusCode()], 200);
    }
}
