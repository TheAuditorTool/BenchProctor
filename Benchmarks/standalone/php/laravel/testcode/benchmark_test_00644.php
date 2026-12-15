<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleSegmentsController
{
    public function settleSegments(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        return response()->json(['ok' => 1]);
    }
}
