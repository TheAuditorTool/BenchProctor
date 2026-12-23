<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'products_', path: '/products')]
class NotifyProductsController
{
    #[Route('/notify', methods: ['POST'])]
    public function notifyProducts(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $note): string => strtoupper($note[0]), (string) $userInput);
        $tileLeaf = base64_decode((string)$data, true) ?: '';
        $tile = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $strip = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $sample = substr($tileLeaf, 0, -32);
        $claims = hash_equals(hash_hmac('sha256', $sample, $tile, true), substr($tileLeaf, -32)) ? openssl_decrypt(substr($sample, 16), 'aes-256-cbc', $strip, OPENSSL_RAW_DATA, substr($sample, 0, 16)) : false;
        return new JsonResponse(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
