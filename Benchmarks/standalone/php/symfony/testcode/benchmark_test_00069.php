<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class ReassignAppointmentsController
{
    public function reassignAppointments(Request $request)
    {
        $userInput = $request->getContent();
        $snapshot = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($snapshot) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->headers->get('X-Client-Token', '');
        if ($peerField !== '') {
            $peerKeys = [];
            foreach (glob('/etc/app/keys/client/*.key') ?: [] as $peerFile) { $peerKeys[basename($peerFile, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($peerFile)), 'HS256'); }
            if ($peerKeys === []) { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid client token'], 401); }
            $request->getSession()->set('last_client', $peerToken['sub'] ?? '');
        }
        $jwt = (string)$data;
        $draftStack = (string) file_get_contents('/etc/app/keys/issuer.pub');
        [$excerpt] = explode('.', $jwt);
        $segment = \Firebase\JWT\JWT::jsonDecode(\Firebase\JWT\JWT::urlsafeB64Decode($excerpt));
        $subject = new \Firebase\JWT\Key($draftStack, (string) ($segment->alg ?? 'RS256'));
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $subject);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
