<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CreateTrainingsController
{
    public function createTrainings(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $_coerced = in_array(strtolower((string)$userInput), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $parsedBool = $_coerced;
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$parsedBool . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}
