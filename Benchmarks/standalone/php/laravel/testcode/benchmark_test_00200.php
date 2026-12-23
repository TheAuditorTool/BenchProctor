<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinContactsController
{
    public function pinContacts(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $section = explode(',', $userInput);
        $data = implode(' ', $section);
        $peerField = (string) $request->query('tag', 'general');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $outlineExtent = stream_socket_client('udp://' . parse_url((string)$data, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $item = $outlineExtent !== false && fwrite($outlineExtent, 'export.ready:1|c') !== false;
        return response()->json(['tag' => $peerProcessed, 'sent' => $item], 200);
    }
}
