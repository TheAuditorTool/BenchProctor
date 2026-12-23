<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/appointments/show', methods: ['POST'])]
class ShowAppointmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $card = [];
        $card[] = (string) $userInput;
        $data = implode('', $card);
        $memoLeaf = new \phpseclib4\Crypt\Blowfish('cbc');
        $memoLeaf->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $memoLeaf->setIV($sample = random_bytes(8));
        $ciphertext = $sample . $memoLeaf->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
