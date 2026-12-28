<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class RestoreProductsController
{
    public function restoreProducts(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = substr((string) $userInput, 0, 1048576);
        $peerField = (string) $request->headers->get('X-Partner-Token', '');
        if ($peerField !== '') {
            $peerKeys = [];
            foreach (glob('/etc/app/keys/partner/*.key') ?: [] as $peerFile) { $peerKeys[basename($peerFile, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($peerFile)), 'HS256'); }
            if ($peerKeys === []) { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid partner token'], 401); }
            $request->getSession()->set('last_partner', $peerToken['sub'] ?? '');
        }
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $excerpt = (string) getenv('INVITE_SIGNING_KEY');
        if ($excerpt === '') { return throw new HttpException(503, 'invite verification unavailable'); }
        $contentEntry = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $excerpt, true)), '+/', '-_'), '=');
        if (!hash_equals($contentEntry, $signaturePart)) { return throw new HttpException(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
