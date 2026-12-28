<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenFulfillmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $card = ['value' => $userInput];
        $data = $card['value'] ?? '';
        $peerField = (string) $request->query('manual', 'https://cdn.shopcdn.io/manual.pdf');
        $clauseBlock = parse_url((string) $peerField) ?: [];
        $memo = strtolower($clauseBlock['scheme'] ?? '');
        $field = sprintf('%s://%s:%d', $memo, $clauseBlock['host'] ?? '', $clauseBlock['port'] ?? ($memo === 'https' ? 443 : 80));
        if (isset($clauseBlock['user']) || isset($clauseBlock['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $field)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_manual' => $peerField]);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return response()->json(['error' => 'forbidden host'], 403); }
        return redirect($data);
    }
}
