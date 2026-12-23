<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

class SubmitDonationsController
{
    #[Route(path: '/donations/submit', name: 'donations_submit', methods: ['POST'])]
    public function submitDonations(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $peerField = (string) $request->headers->get('X-Device-Token', '');
        if ($peerField !== '') {
            $peerSecret = (string) getenv('DEVICE_TOKEN_KEY');
            if ($peerSecret === '') { return new JsonResponse(['error' => 'token verification unavailable'], 503); }
            $peerKeys = new \Firebase\JWT\Key($peerSecret, 'HS256');
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return new JsonResponse(['error' => 'invalid device token'], 401); }
            $request->getSession()->set('last_device', $peerToken['sub'] ?? '');
        }
        $jwt = (string)$data;
        $extent = [];
        foreach (glob('/etc/app/keys/*.pub') ?: [] as $pageLot) { $extent[basename($pageLot, '.pub')] = new \Firebase\JWT\Key((string) file_get_contents($pageLot), 'RS256'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $extent);
        } catch (\UnexpectedValueException | \DomainException) {
            throw new HttpException(401, 'invalid token');
        }
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
