<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TrackProposalsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $sample = (float)$userInput;
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$sample . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}
