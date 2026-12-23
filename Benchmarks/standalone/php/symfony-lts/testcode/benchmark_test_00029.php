<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CancelFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $summary) { $data = $userInput; }
        $passageRow = (float)$data;
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$passageRow . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}
