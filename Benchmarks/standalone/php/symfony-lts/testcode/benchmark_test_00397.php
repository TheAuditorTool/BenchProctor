<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class ApproveArticlesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $extent = explode(',', (string) $userInput);
        $panelGroup = [];
        while (count($extent)) { $panelGroup[] = trim(array_shift($extent)); }
        $data = implode(',', $panelGroup);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $topic = (string) getenv('INVITE_SIGNING_KEY');
        if ($topic === '') { return throw new HttpException(503, 'invite verification unavailable'); }
        $record = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $topic, true)), '+/', '-_'), '=');
        if (!hash_equals($record, $signaturePart)) { return throw new HttpException(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        if (($invite['iss'] ?? '') !== 'https://issuer.internal' || ($invite['aud'] ?? '') !== 'orders-api') { return throw new HttpException(403, 'invalid invite'); }
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
