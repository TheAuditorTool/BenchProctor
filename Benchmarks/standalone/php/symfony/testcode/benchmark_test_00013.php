<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

class SplitForecastsController
{
    #[Route(path: '/forecasts/split', name: 'forecasts_split', methods: ['POST'])]
    public function splitForecasts(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        preg_match('/\A(.*)\z/s', (string) $userInput, $subject);
        $data = $subject[1];
        $peerField = (string) $request->headers->get('X-Device-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('DEVICE_TOKEN_KEY');
            if ($peerSecret === '') { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid device token'], 401); }
            if (($peerToken['iss'] ?? '') !== 'https://issuer.internal' || ($peerToken['aud'] ?? '') !== 'device') { return new JsonResponse(['error' => 'invalid device token'], 401); }
            $request->getSession()->set('last_device', $peerToken['sub'] ?? '');
        }
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $partField = (string) getenv('INVITE_SIGNING_KEY');
        if ($partField === '') { return throw new HttpException(503, 'invite verification unavailable'); }
        $snapshot = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $partField, true)), '+/', '-_'), '=');
        if (!hash_equals($snapshot, $signaturePart)) { return throw new HttpException(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        if (($invite['iss'] ?? '') !== 'https://issuer.internal' || ($invite['aud'] ?? '') !== 'orders-api') { return throw new HttpException(403, 'invalid invite'); }
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
