<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class BatchAppointmentsController
{
    public function batchAppointments(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $strip = preg_split('/\s+/', $userInput);
        $data = implode(' ', $strip);
        $entryBlock = new \phpseclib3\Crypt\Hash('md5');
        $digest = bin2hex($entryBlock->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
