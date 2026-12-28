<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'prescriptions_', path: '/prescriptions')]
class ReschedulePrescriptionsController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function reschedulePrescriptions(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $element) { $data = $userInput; }
        $sentenceLine = random_bytes(SODIUM_CRYPTO_AEAD_XCHACHA20POLY1305_IETF_NPUBBYTES);
        $rowTile = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $sentenceLine . sodium_crypto_aead_xchacha20poly1305_ietf_encrypt((string)$data, '', $sentenceLine, $rowTile);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
