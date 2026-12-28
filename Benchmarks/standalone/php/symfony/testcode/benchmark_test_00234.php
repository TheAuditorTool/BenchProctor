<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/listings/extend', methods: ['POST'])]
class ExtendListingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $panel = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($panel->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
