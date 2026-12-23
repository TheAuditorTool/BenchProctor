<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CreateWarrantiesController
{
    public function createWarranties(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $slot = (string)$userInput;
        if (strlen($slot) > 0 && in_array($slot[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $slot = "'" . $slot;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $slot) . '",data' . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
