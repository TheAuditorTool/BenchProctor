<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/payments/batch', methods: ['POST'])]
class BatchPaymentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $chunk = (string) getenv('PAYLOAD_MAC_KEY');
        [$paragraphItem, $record] = array_pad(explode('.', (string)$data, 2), 2, '');
        if ($chunk === '' || !hash_equals(hash_hmac('sha256', $record, $chunk), $paragraphItem)) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($record);
        return new JsonResponse(["committed" => true]);
    }
}
