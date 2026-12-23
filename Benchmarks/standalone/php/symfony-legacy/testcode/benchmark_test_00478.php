<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class UpdateLeadsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->headers->get('X-Client-Token', '');
        if ($peerField !== '') {
            $peerKeys = [];
            foreach (glob('/etc/app/keys/client/*.key') ?: [] as $peerFile) { $peerKeys[basename($peerFile, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($peerFile)), 'HS256'); }
            if ($peerKeys === []) { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid client token'], 401); }
            $request->getSession()->set('last_client', $peerToken['sub'] ?? '');
        }
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $payload = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $signature = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $portion = basename((string) ((json_decode($payload, true) ?: [])['kid'] ?? ''));
        $paragraphUnit = '/etc/app/keys/' . $portion . '.pub';
        if ($portion === '' || !is_file($paragraphUnit)) { return throw new HttpException(403, 'invalid signature'); }
        $partnerKey = openssl_pkey_get_public((string) file_get_contents($paragraphUnit));
        if (openssl_verify($payload, $signature, $partnerKey, OPENSSL_ALGO_SHA256) !== 1) { return throw new HttpException(403, 'invalid signature'); }
        $order = json_decode($payload, true) ?: [];
        return new JsonResponse(['order' => $order['id'] ?? null], 200);
    }
}
