<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'rentals_', path: '/rentals')]
class TallyRentalsController
{
    #[Route('/tally', methods: ['POST'])]
    public function tallyRentals(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $phrase = base64_decode((string)$data, true) ?: '';
        $pageColumn = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $paragraph = sodium_crypto_aead_chacha20poly1305_ietf_decrypt(substr($phrase, 12), '', substr($phrase, 0, 12), $pageColumn);
        return new JsonResponse(['claims' => $paragraph === false ? null : json_decode($paragraph, true)], 200);
    }
}
