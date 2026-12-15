<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class SummarizePrescriptionsController
{
    #[Route(path: '/prescriptions/summarize', name: 'prescriptions_summarize', methods: ['POST'])]
    public function summarizePrescriptions(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $blowfish = new \phpseclib4\Crypt\Blowfish('cbc');
        $blowfish->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $blowfish->setIV($iv = random_bytes(8));
        $ciphertext = $iv . $blowfish->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
