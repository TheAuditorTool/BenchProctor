<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RateTripsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
