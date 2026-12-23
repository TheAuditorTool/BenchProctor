<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'installments_', path: '/installments')]
class SuspendInstallmentsController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendInstallments(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $digest = hash('md5', (string)$userInput);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
