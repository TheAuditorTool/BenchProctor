<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'forecasts_', path: '/forecasts')]
class MergeForecastsController
{
    #[Route('/merge', methods: ['POST'])]
    public function mergeForecasts(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $sample) { $data = $userInput; }
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $clausePanel = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $section, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $clausePanel);
        return new JsonResponse(['sealed' => base64_encode($section), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
