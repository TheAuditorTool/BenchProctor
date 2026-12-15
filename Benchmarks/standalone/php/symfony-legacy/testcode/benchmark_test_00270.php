<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'customers_', path: '/customers')]
class ReopenCustomersController
{
    #[Route('/reopen', methods: ['POST'])]
    public function reopenCustomers(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $inviteKey = (string) getenv('INVITE_SIGNING_KEY');
        if ($inviteKey === '') { return throw new HttpException(503, 'invite verification unavailable'); }
        $expected = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $inviteKey, true)), '+/', '-_'), '=');
        if (!hash_equals($expected, $signaturePart)) { return throw new HttpException(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        if (($invite['iss'] ?? '') !== 'https://issuer.internal' || ($invite['aud'] ?? '') !== 'orders-api') { return throw new HttpException(403, 'invalid invite'); }
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
