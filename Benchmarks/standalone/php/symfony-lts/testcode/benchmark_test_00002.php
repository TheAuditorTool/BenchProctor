<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/batches/notify', methods: ['POST'])]
class NotifyBatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $part = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($part->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
