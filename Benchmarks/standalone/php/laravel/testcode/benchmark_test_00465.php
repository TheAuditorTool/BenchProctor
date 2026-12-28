<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TrackOrdersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $notice = ['value' => $userInput];
        $data = $notice['value'] ?? '';
        $peerField = (string) $request->query('manual', 'https://cdn.shopcdn.io/manual.pdf');
        $sheetItem = parse_url((string) $peerField) ?: [];
        $sentence = strtolower($sheetItem['scheme'] ?? '');
        $card = sprintf('%s://%s:%d', $sentence, $sheetItem['host'] ?? '', $sheetItem['port'] ?? ($sentence === 'https' ? 443 : 80));
        if (isset($sheetItem['user']) || isset($sheetItem['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $card)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_manual' => $peerField]);
        return redirect($data);
    }
}
