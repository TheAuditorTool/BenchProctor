<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class ShowBenefitsController
{
    #[Route(path: '/benefits/show', name: 'benefits_show', methods: ['POST'])]
    public function showBenefits(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $_coerced = (float)$data;
        $processed = $_coerced;
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$processed . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}
