<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'leases_', path: '/leases')]
class ShowLeasesController
{
    #[Route('/show', methods: ['POST'])]
    public function showLeases(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $notice): string => strtoupper($notice[0]), (string) $userInput);
        $detailPart = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $clause = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $record = random_bytes(16);
        $extent = $record . openssl_encrypt((string)$data, 'aes-256-cbc', $detailPart, OPENSSL_RAW_DATA, $record);
        $ciphertext = $extent . hash_hmac('sha256', $extent, $clause, true);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
