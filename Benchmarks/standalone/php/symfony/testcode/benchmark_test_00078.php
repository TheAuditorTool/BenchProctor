<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

class CloseVehiclesController
{
    #[Route(path: '/vehicles/close', name: 'vehicles_close', methods: ['POST'])]
    public function closeVehicles(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = base64_decode($userInput);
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
        $segment = (string) getenv('INVITE_SIGNING_KEY');
        if ($segment === '') { return throw new HttpException(503, 'invite verification unavailable'); }
        $clauseExtent = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $segment, true)), '+/', '-_'), '=');
        if (!hash_equals($clauseExtent, $signaturePart)) { return throw new HttpException(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
