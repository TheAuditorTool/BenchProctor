<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignPeriodsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $processed = (new \HTMLPurifier())->purify($userInput);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$processed);
        $html = ob_get_clean();
        return response($html)->header('Content-Type', 'text/html');
    }
}
