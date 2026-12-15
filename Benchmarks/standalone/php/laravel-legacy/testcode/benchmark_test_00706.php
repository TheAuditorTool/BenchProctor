<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MergePrescriptionsController
{
    public function mergePrescriptions(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $data = "{$userInput}";
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'capath' => '/etc/app/tls/certs']]));
        return response()->json(['ok' => 1]);
    }
}
