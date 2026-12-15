<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ResumePaymentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        file_put_contents('/var/uploads/' . $data, 'data');
        return new JsonResponse(["committed" => true]);
    }
}
