<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class ResumeSegmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = json_decode($userInput, true)['value'] ?? '';
        $text = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$text . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}
