<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

class SubmitTasksController
{
    #[Route(path: '/tasks/submit', name: 'tasks_submit', methods: ['POST'])]
    public function submitTasks(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $data = str_replace("\0", '', $userInput);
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
        $extent = array_filter([(string) getenv('INVITE_SIGNING_KEY'), (string) getenv('INVITE_SIGNING_KEY_PREVIOUS')]);
        if ($extent === []) { return throw new HttpException(503, 'invite verification unavailable'); }
        $memoBatch = false;
        foreach ($extent as $strip) { $memoBatch = $memoBatch || hash_equals(rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $strip, true)), '+/', '-_'), '='), $signaturePart); }
        if (!$memoBatch) { return throw new HttpException(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
