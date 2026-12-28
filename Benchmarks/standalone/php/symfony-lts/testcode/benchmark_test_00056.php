<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'registrations_', path: '/registrations')]
class TallyRegistrationsController
{
    #[Route('/tally', methods: ['POST'])]
    public function tallyRegistrations(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = ($userInput !== null) ? $userInput : '';
        $excerpt = random_bytes(16);
        $captionSheet = new \phpseclib4\Crypt\RC4();
        $captionSheet->setKey(hash_hmac('sha256', $excerpt, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $excerpt . $captionSheet->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
