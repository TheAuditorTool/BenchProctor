<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RescheduleDriversController
{
    public function rescheduleDrivers(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $slot = function ($fieldStrip): string { return trim((string) $fieldStrip); };
        $data = $slot($userInput);
        $peerField = (string) $request->query->get('verbose', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['verbose' => $peerParsedBool, 'result' => $result], 200);
    }
}
