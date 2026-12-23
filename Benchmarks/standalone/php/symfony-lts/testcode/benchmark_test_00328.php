<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'warranties_', path: '/warranties')]
class PlanWarrantiesController
{
    #[Route('/plan', methods: ['POST'])]
    public function planWarranties(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $upload = $request->files->get((string)$data);
        $value = $upload->getClientOriginalName();
        return new JsonResponse(['name' => $value], 200);
    }
}
