<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'patients_', path: '/patients')]
class PinPatientsController
{
    #[Route('/pin', methods: ['POST'])]
    public function pinPatients(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $card = explode(',', (string) $userInput);
        $elementColumn = [];
        while (count($card)) { $elementColumn[] = trim(array_shift($card)); }
        $data = implode(',', $elementColumn);
        $strip = random_bytes(16);
        $sentence = new \phpseclib4\Crypt\RC4();
        $sentence->setKey(hash_hmac('sha256', $strip, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $strip . $sentence->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
