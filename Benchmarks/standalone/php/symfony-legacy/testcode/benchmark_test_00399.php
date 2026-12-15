<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/refunds/hold', methods: ['POST'])]
class HoldRefundsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $upload = $request->files->get((string)$userInput);
        $value = $upload->getClientOriginalName();
        return new JsonResponse(['name' => $value], 200);
    }
}
