<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PrioritizePartnersController
{
    #[Route(path: '/partners/prioritize', name: 'partners_prioritize', methods: ['POST'])]
    public function prioritizePartners(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $excerpt = function ($recordLeaf): string { return trim((string) $recordLeaf); };
        $data = $excerpt($userInput);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $segment = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $listing = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $sample = openssl_pkey_get_public((string) file_get_contents('/etc/app/keys/partner.pub'));
        openssl_verify($segment, $listing, $sample, OPENSSL_ALGO_SHA256);
        $contentRecord = json_decode($segment, true) ?: [];
        return new JsonResponse(['order' => $contentRecord['id'] ?? null], 200);
    }
}
