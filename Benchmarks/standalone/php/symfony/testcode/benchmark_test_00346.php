<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'wishlists_', path: '/wishlists')]
class RescheduleWishlistsController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleWishlists(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $column = array_filter([(string) getenv('INVITE_SIGNING_KEY'), (string) getenv('INVITE_SIGNING_KEY_PREVIOUS')]);
        if ($column === []) { return throw new HttpException(503, 'invite verification unavailable'); }
        $itemBatch = false;
        foreach ($column as $field) { $itemBatch = $itemBatch || hash_equals(rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $field, true)), '+/', '-_'), '='), $signaturePart); }
        if (!$itemBatch) { return throw new HttpException(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $fragment);
        return new JsonResponse(['email' => $fragment['email'] ?? null, 'team' => $fragment['team'] ?? null], 200);
    }
}
