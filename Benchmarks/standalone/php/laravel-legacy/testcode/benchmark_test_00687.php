<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TallyRewardsController
{
    public function tallyRewards(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $passage = function ($noticeCard): string { return trim((string) $noticeCard); };
        $data = $passage($userInput);
        $text = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $quote = $text[(string) $data] ?? 'https://api.corp.lan/health';
        $draft = stream_socket_client('udp://' . parse_url((string)$quote, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $slotSheet = $draft !== false && fwrite($draft, 'export.ready:1|c') !== false;
        return response()->json(['sent' => $slotSheet], 200);
    }
}
