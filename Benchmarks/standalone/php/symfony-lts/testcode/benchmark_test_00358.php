<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/contracts/resume', methods: ['POST'])]
class ResumeContractsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie(\Symfony\Component\HttpFoundation\Cookie::create('__Secure-session', (string)$data, 0, '/', null, true, true, false, 'Strict'));
        return $resp;
    }
}
