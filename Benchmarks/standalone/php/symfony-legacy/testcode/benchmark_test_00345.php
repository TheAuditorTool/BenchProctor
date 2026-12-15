<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'prescriptions_', path: '/prescriptions')]
class MergePrescriptionsController
{
    #[Route('/merge', methods: ['POST'])]
    public function mergePrescriptions(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $dataKey = random_bytes(32);
        $encKey = hash_hmac('sha256', 'enc', (string) $dataKey, true);
        $macKey = hash_hmac('sha256', 'mac', (string) $dataKey, true);
        $iv = random_bytes(16);
        $sealedBody = $iv . openssl_encrypt((string)$data, 'aes-256-cbc', $encKey, OPENSSL_RAW_DATA, $iv);
        $sealed = $sealedBody . hash_hmac('sha256', $sealedBody, $macKey, true);
        openssl_public_encrypt($dataKey, $wrappedKey, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        return new JsonResponse(['sealed' => base64_encode($sealed), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
