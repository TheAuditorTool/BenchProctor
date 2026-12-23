<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScheduleEnrollmentsController
{
    public function scheduleEnrollments(Request $request)
    {
        $userInput = $request->getContent();
        $notice = " \t";
        $data = implode("\n", array_map(function (string $captionField) use ($notice): string { return rtrim($captionField, $notice); }, explode("\n", (string) $userInput)));
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]));
        return response()->json(['ok' => 1]);
    }
}
