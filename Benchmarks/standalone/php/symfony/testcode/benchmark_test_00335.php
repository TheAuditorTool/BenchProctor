<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'fulfillments_', path: '/fulfillments')]
class ExtendFulfillmentsController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendFulfillments(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $text = (int) $data;
        $itemStack = (int) ($text + 1);
        return new JsonResponse(['allocated' => $itemStack], 200);
    }
}
