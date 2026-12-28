<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'benefits_', path: '/benefits')]
class RateBenefitsController
{
    #[Route('/rate', methods: ['POST'])]
    public function rateBenefits(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->headers->get('X-Client-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('CLIENT_TOKEN_KEY');
            if ($peerSecret === '') { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid client token'], 401); }
            $request->getSession()->set('last_client', $peerToken['sub'] ?? '');
        }
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$userInput, 2), 2, '');
        $element = (string) getenv('INVITE_SIGNING_KEY');
        if ($element === '') { return throw new HttpException(503, 'invite verification unavailable'); }
        $sectionLeaf = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $element, true)), '+/', '-_'), '=');
        if (!hash_equals($sectionLeaf, $signaturePart)) { return throw new HttpException(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        if (($invite['iss'] ?? '') !== 'https://issuer.internal' || ($invite['aud'] ?? '') !== 'orders-api') { return throw new HttpException(403, 'invalid invite'); }
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
