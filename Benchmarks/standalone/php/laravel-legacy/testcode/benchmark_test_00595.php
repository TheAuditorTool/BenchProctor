<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        return response()->json(['ok' => 1]);
    }
}
