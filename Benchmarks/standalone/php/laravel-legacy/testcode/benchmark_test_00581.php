<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishKitsController
{
    public function publishKits(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $metrics = stream_socket_client('udp://' . parse_url((string)$data, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $sent = $metrics !== false && fwrite($metrics, 'export.ready:1|c') !== false;
        return response()->json(['sent' => $sent], 200);
    }
}
