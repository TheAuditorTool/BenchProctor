<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'estimates_', path: '/estimates')]
class ActivateEstimatesController
{
    #[Route('/activate', methods: ['POST'])]
    public function activateEstimates(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $record = preg_split('/\s+/', $userInput);
        $data = implode(' ', $record);
        $subjectLot = random_bytes(16);
        $clause = new \phpseclib3\Crypt\RC4();
        $clause->setKey(hash_hmac('sha256', $subjectLot, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $subjectLot . $clause->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
