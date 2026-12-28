<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RestoreInspectionsController
{
    public function restoreInspections(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $piece = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($piece) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->headers->get('X-Client-Token', '');
        if ($peerField !== '') {
            $peerKeys = [];
            foreach (glob('/etc/app/keys/client/*.key') ?: [] as $quoteBlock) { $peerKeys[basename($quoteBlock, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($quoteBlock)), 'HS256'); }
            if ($peerKeys === []) { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid client token'], 401); }
            $request->getSession()->set('last_client', $peerToken['sub'] ?? '');
        }
        [, $record] = array_pad(explode('.', (string)$data), 2, '');
        $claims = json_decode(\Firebase\JWT\JWT::urlsafeB64Decode($record), true) ?: [];
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
