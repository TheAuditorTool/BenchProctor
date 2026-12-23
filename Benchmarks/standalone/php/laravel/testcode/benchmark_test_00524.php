<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignPositionsController
{
    public function assignPositions(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $row = [];
        $row[] = (string) $userInput;
        $data = implode('', $row);
        $peerField = (string) $request->query('banner', 'https://cdn.shopcdn.io/banner.png');
        $itemTile = parse_url((string) $peerField) ?: [];
        $memo = strtolower($itemTile['scheme'] ?? '');
        $column = sprintf('%s://%s:%d', $memo, $itemTile['host'] ?? '', $itemTile['port'] ?? ($memo === 'https' ? 443 : 80));
        if (isset($itemTile['user']) || isset($itemTile['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $column)) { return response()->json(['error' => 'forbidden host'], 403); }
        $errno = 0; $errstr = '';
        fsockopen((string) parse_url((string)$data, PHP_URL_HOST), 80, $errno, $errstr, 30);
        return response()->json(['banner' => $peerField, 'ok' => 1]);
    }
}
