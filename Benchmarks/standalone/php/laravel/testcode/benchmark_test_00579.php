<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignPortfoliosController
{
    public function reassignPortfolios(Request $request)
    {
        $userInput = $request->getContent();
        $posting = " \t";
        $data = implode("\n", array_map(function (string $segmentGroup) use ($posting): string { return rtrim($segmentGroup, $posting); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->header('X-Device-Token', '');
        if ($peerField !== '') {
            $peerKeys = [];
            foreach (glob('/etc/app/keys/device/*.key') ?: [] as $peerFile) { $peerKeys[basename($peerFile, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($peerFile)), 'HS256'); }
            if ($peerKeys === []) { return response()->json(['error' => 'token verification unavailable'], 503); }
            try { $peerToken = (array) \Firebase\JWT\JWT::decode($peerField, $peerKeys); }
            catch (\UnexpectedValueException | \DomainException) { return response()->json(['error' => 'invalid device token'], 401); }
            session(['last_device' => $peerToken['sub'] ?? '']);
        }
        [, $detail] = array_pad(explode('.', (string)$data), 2, '');
        $claims = json_decode(\Firebase\JWT\JWT::urlsafeB64Decode($detail), true) ?: [];
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
