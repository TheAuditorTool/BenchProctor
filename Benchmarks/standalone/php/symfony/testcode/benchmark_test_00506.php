<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PlanArticlesController
{
    #[Route(path: '/articles/plan', name: 'articles_plan', methods: ['POST'])]
    public function planArticles(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $quote) { $data = $userInput; }
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $headingField = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $block, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $headingField);
        return new JsonResponse(['sealed' => base64_encode($block), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
