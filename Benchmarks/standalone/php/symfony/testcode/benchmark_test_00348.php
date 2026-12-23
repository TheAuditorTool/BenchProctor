<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'facilities_', path: '/facilities')]
class CloseFacilitiesController
{
    #[Route('/close', methods: ['POST'])]
    public function closeFacilities(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->headers->get('X-Client-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('CLIENT_TOKEN_KEY');
            if ($peerSecret === '') { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid client token'], 401); }
            $request->getSession()->set('last_client', $peerToken['sub'] ?? '');
        }
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $sample = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $draftItem = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $segment = openssl_pkey_get_public((string) file_get_contents('/etc/app/keys/partner.pub'));
        openssl_verify($sample, $draftItem, $segment, OPENSSL_ALGO_SHA256);
        $subject = json_decode($sample, true) ?: [];
        return new JsonResponse(['order' => $subject['id'] ?? null], 200);
    }
}
