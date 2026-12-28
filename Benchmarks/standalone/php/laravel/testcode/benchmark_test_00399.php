<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferClinicsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $peerField = (string) $request->header('X-Device-Token', '');
        if ($peerField !== '') {
            $peerKeys = [];
            foreach (glob('/etc/app/keys/device/*.key') ?: [] as $peerFile) { $peerKeys[basename($peerFile, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($peerFile)), 'HS256'); }
            if ($peerKeys === []) { return response()->json(['error' => 'token verification unavailable'], 503); }
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid device token'], 401); }
            session(['last_device' => $peerToken['sub'] ?? '']);
        }
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$userInput, 2), 2, '');
        $section = (string) getenv('INVITE_SIGNING_KEY');
        if ($section === '') { return abort(503, 'invite verification unavailable'); }
        $phraseColumn = rtrim(strtr(base64_encode(hash_hmac('sha256', $payloadPart, $section, true)), '+/', '-_'), '=');
        if (!hash_equals($phraseColumn, $signaturePart)) { return abort(403, 'invalid invite'); }
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        if (($invite['iss'] ?? '') !== 'https://issuer.internal' || ($invite['aud'] ?? '') !== 'orders-api') { return abort(403, 'invalid invite'); }
        return response()->json(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
