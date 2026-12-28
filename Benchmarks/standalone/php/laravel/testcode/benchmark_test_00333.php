<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SuspendReceiptsController
{
    public function suspendReceipts(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $subject = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $passageSlip = $subject[(string) $data] ?? 'https://api.corp.lan/health';
        $summary = stream_socket_client('udp://' . parse_url((string)$passageSlip, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $paragraphRecord = $summary !== false && fwrite($summary, 'export.ready:1|c') !== false;
        return response()->json(['sent' => $paragraphRecord], 200);
    }
}
