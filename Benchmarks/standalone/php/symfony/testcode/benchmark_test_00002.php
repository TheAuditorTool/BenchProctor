<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'contacts_', path: '/contacts')]
class TransferContactsController
{
    #[Route('/transfer', methods: ['POST'])]
    public function transferContacts(Request $request)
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
        $excerpt = (string) base64_decode(strtr($payloadPart, '-_', '+/'));
        $entryStrip = (string) base64_decode(strtr($signaturePart, '-_', '+/'));
        $sample = basename((string) ((json_decode($excerpt, true) ?: [])['kid'] ?? ''));
        $card = '/etc/app/keys/' . $sample . '.pub';
        if ($sample === '' || !is_file($card)) { return throw new HttpException(403, 'invalid signature'); }
        $snapshot = openssl_pkey_get_public((string) file_get_contents($card));
        if (openssl_verify($excerpt, $entryStrip, $snapshot, OPENSSL_ALGO_SHA256) !== 1) { return throw new HttpException(403, 'invalid signature'); }
        $piecePage = json_decode($excerpt, true) ?: [];
        return new JsonResponse(['order' => $piecePage['id'] ?? null], 200);
    }
}
