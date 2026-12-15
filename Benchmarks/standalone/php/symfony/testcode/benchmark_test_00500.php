<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReassignPatientsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $quotedArg = escapeshellarg((string)$data);
        system('ping -c 1 -- ' . (string)$quotedArg);
        return new JsonResponse(["committed" => true]);
    }
}
