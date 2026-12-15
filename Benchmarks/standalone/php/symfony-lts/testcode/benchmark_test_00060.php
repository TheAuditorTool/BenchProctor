<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SubmitItinerariesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = "{$userInput}";
        unlink('/var/app/data/' . $data);
        return new JsonResponse(["committed" => true]);
    }
}
