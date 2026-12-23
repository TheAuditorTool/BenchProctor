<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TransferContractsController
{
    public function transferContracts(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $section = [];
        $section[] = (string) $userInput;
        $data = implode('', $section);
        $peerField = (string) $request->query('banner', 'https://cdn.shopcdn.io/banner.png');
        $phraseLine = parse_url((string) $peerField) ?: [];
        $memo = strtolower($phraseLine['scheme'] ?? '');
        $piece = sprintf('%s://%s:%d', $memo, $phraseLine['host'] ?? '', $phraseLine['port'] ?? ($memo === 'https' ? 443 : 80));
        if (isset($phraseLine['user']) || isset($phraseLine['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $piece)) { return response()->json(['error' => 'forbidden host'], 403); }
        $row = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $fieldLine = $row[(string) $data] ?? 'https://api.corp.lan/health';
        $errno = 0; $errstr = '';
        fsockopen((string) parse_url((string)$fieldLine, PHP_URL_HOST), 80, $errno, $errstr, 30);
        return response()->json(['banner' => $peerField, 'ok' => 1]);
    }
}
