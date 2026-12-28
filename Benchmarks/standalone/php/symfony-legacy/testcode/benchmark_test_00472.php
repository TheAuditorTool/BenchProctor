<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Validator\Validation;

class ReassignWarrantiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $extent): string => strtoupper($extent[0]), (string) $userInput);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        $slotField = array_filter([(string) getenv('INVITE_SIGNING_KEY'), (string) getenv('INVITE_SIGNING_KEY_PREVIOUS')]);
        if ($slotField === []) { return throw new HttpException(503, 'invite verification unavailable'); }
        $text = false;
        foreach ($slotField as $note) { $text = $text || hash_equals(rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $note, true)), '+/', '-_'), '='), $signaturePart); }
        if (!$text) { return throw new HttpException(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return new JsonResponse(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
