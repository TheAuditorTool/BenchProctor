<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;

class ApproveInstallmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $excerpt = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $excerpt->payload;
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $itemLot = array_filter([(string) getenv('INVITE_SIGNING_KEY'), (string) getenv('INVITE_SIGNING_KEY_PREVIOUS')]);
        if ($itemLot === []) { return throw new HttpException(503, 'invite verification unavailable'); }
        $sample = false;
        foreach ($itemLot as $snapshot) { $sample = $sample || hash_equals(rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $snapshot, true)), '+/', '-_'), '='), $signaturePart); }
        if (!$sample) { return throw new HttpException(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
