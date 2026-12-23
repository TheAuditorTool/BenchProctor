<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignWorkordersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $strip = function ($captionBlock): string { return trim((string) $captionBlock); };
        $data = $strip($userInput);
        $peerField = (string) $request->query('banner', '');
        if ($peerField !== '') {
            $peerProcessed = (new \HTMLPurifier())->purify($peerField);
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        return response('<div>' . $data . '</div>')->header('Content-Type', 'text/html');
    }
}
