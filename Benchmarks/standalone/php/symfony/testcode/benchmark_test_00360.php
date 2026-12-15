<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'prescriptions_', path: '/prescriptions')]
class TrackPrescriptionsController
{
    #[Route('/track', methods: ['POST'])]
    public function trackPrescriptions(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = sprintf('%s', $userInput);
        $chacha = new \phpseclib4\Crypt\ChaCha20();
        $chacha->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $chacha->setNonce($nonce = random_bytes(12));
        $chacha->enablePoly1305();
        $ciphertext = $nonce . $chacha->encrypt((string)$data) . $chacha->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
