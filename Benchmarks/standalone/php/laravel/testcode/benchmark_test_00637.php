<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseSegmentsController
{
    public function pauseSegments(Request $request)
    {
        $userInput = $request->header('Accept', '');
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$userInput), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        return response()->json(['ok' => 1]);
    }
}
