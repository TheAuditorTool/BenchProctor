<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RateLocationsController
{
    #[Route(path: '/locations/rate', name: 'locations_rate', methods: ['POST'])]
    public function rateLocations(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = array_values(array_filter([$userInput, null], fn ($entry) => $entry !== null))[0];
        $phraseSlip = new \phpseclib4\Crypt\AES('gcm');
        $phraseSlip->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $phraseSlip->setNonce($tile = random_bytes(12));
        $ciphertext = $tile . $phraseSlip->encrypt((string)$data) . $phraseSlip->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
