<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class PrioritizeTimesheetsController
{
    #[Route(path: '/timesheets/prioritize', name: 'timesheets_prioritize', methods: ['POST'])]
    public function prioritizeTimesheets(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $tile = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $portionPart = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $remark = random_bytes(16);
        $note = $remark . openssl_encrypt((string)$data, 'aes-256-cbc', $tile, OPENSSL_RAW_DATA, $remark);
        $ciphertext = $note . hash_hmac('sha256', $note, $portionPart, true);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
