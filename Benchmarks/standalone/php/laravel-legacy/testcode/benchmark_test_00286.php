<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeEstimatesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $posting = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $posting->value();
        $peerField = (string) $request->query('manual', 'https://cdn.shopcdn.io/manual.pdf');
        $sentenceSlip = parse_url((string) $peerField) ?: [];
        $content = strtolower($sentenceSlip['scheme'] ?? '');
        $remark = sprintf('%s://%s:%d', $content, $sentenceSlip['host'] ?? '', $sentenceSlip['port'] ?? ($content === 'https' ? 443 : 80));
        if (isset($sentenceSlip['user']) || isset($sentenceSlip['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $remark)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_manual' => $peerField]);
        $block = stream_socket_client('udp://' . parse_url((string)$data, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $cardStrip = $block !== false && fwrite($block, 'export.ready:1|c') !== false;
        return response()->json(['sent' => $cardStrip], 200);
    }
}
