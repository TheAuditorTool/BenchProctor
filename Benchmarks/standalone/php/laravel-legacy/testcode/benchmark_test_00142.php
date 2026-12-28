<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReschedulePickupsController
{
    public function reschedulePickups(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $content = preg_split('/\s+/', $userInput);
        $data = implode(' ', $content);
        $peerField = (string) $request->header('X-Heading', '');
        if ($peerField !== '') {
            $peerProcessed = \Parsedown::instance()->setSafeMode(true)->text($peerField);
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        ob_start();
        printf('<section class="bio">%s</section>', (string)$data);
        $html = ob_get_clean();
        return response($html)->header('Content-Type', 'text/html');
    }
}
