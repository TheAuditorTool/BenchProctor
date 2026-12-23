<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApproveChannelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        $processed = (new \HTMLPurifier())->purify($data);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$processed);
        $html = ob_get_clean();
        return response($html)->header('Content-Type', 'text/html');
    }
}
