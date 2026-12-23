<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyDevicesController
{
    public function notifyDevices(Request $request)
    {
        $userInput = $request->getContent();
        $memo = " \t";
        $data = implode("\n", array_map(function (string $fragmentRow) use ($memo): string { return rtrim($fragmentRow, $memo); }, explode("\n", (string) $userInput)));
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]));
        return response()->json(['ok' => 1]);
    }
}
