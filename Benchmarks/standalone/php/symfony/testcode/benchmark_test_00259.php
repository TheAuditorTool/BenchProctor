<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'promotions_', path: '/promotions')]
class PricePromotionsController
{
    #[Route('/price', methods: ['POST'])]
    public function pricePromotions(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Device-Token', '');
        if ($peerField !== '') {
            $peerKeys = [];
            foreach (glob('/etc/app/keys/device/*.key') ?: [] as $peerFile) { $peerKeys[basename($peerFile, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($peerFile)), 'HS256'); }
            if ($peerKeys === []) { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid device token'], 401); }
            $request->getSession()->set('last_device', $peerToken['sub'] ?? '');
        }
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $caption = (string) getenv('INVITE_SIGNING_KEY');
        if ($caption === '') { return throw new HttpException(503, 'invite verification unavailable'); }
        $summaryLine = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $caption, true)), '+/', '-_'), '=');
        if (!hash_equals($summaryLine, $signaturePart)) { return throw new HttpException(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $segment);
        if (($segment['iss'] ?? '') !== 'https://issuer.internal' || ($segment['aud'] ?? '') !== 'orders-api') { return throw new HttpException(403, 'invalid invite'); }
        return new JsonResponse(['email' => $segment['email'] ?? null, 'team' => $segment['team'] ?? null], 200);
    }
}
