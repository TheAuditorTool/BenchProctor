<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'surveys_', path: '/surveys')]
class ConfirmSurveysController
{
    #[Route('/confirm', methods: ['POST'])]
    public function confirmSurveys(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $element = explode(',', (string) $userInput);
        $cardTile = [];
        while (count($element)) { $cardTile[] = trim(array_shift($element)); }
        $data = implode(',', $cardTile);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $field = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $subject, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $field);
        return new JsonResponse(['sealed' => base64_encode($subject), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
