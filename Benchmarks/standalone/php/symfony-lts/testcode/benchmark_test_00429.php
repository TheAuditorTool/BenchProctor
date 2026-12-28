<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class AssignToursController
{
    #[Route(path: '/tours/assign', name: 'tours_assign', methods: ['POST'])]
    public function assignTours(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $slot = new \phpseclib4\Crypt\Blowfish('cbc');
        $slot->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $slot->setIV($sheetCard = random_bytes(8));
        $ciphertext = $sheetCard . $slot->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
