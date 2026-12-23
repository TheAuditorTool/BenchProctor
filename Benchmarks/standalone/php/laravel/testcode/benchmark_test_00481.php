<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyEnrollmentsController
{
    public function notifyEnrollments(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query('tag', 'general');
        $paragraph = [];
        proc_close(proc_open(['logger', '-t', 'tag', '--', $peerField], [], $paragraph));
        $sectionSlip = popen('whois -- ' . (string)$data, 'r');
        $sample = stream_get_contents($sectionSlip);
        pclose($sectionSlip);
        return response()->json(['record' => $sample], 200);
    }
}
