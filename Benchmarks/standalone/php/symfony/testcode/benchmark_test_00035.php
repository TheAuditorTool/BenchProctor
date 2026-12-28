<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/returns/update', methods: ['POST'])]
class UpdateReturnsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $quote = base64_decode((string)$data, true) ?: '';
        $draftEntry = openssl_decrypt(substr($quote, 28), 'aes-256-gcm', getenv('DATA_ENC_KEY'), OPENSSL_RAW_DATA, substr($quote, 0, 12), substr($quote, 12, 16));
        return new JsonResponse(['claims' => $draftEntry === false ? null : json_decode($draftEntry, true)], 200);
    }
}
