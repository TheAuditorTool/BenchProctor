<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PrioritizeInspectionsController
{
    public function prioritizeInspections(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        $fragment = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $elementStack = random_bytes(32);
        $notice = random_bytes(12);
        $strip = '';
        $contentField = openssl_encrypt((string)$data, 'aes-256-gcm', $elementStack, 0, $notice, $strip);
        $excerptEntry = base64_encode($notice . $strip . $contentField);
        openssl_public_encrypt($elementStack, $sheetLot, $fragment, OPENSSL_PKCS1_OAEP_PADDING);
        $chunkBlock = [$sheetLot];
        return new JsonResponse(['sealed' => base64_encode($excerptEntry), 'key' => base64_encode($chunkBlock[0])], 200);
    }
}
