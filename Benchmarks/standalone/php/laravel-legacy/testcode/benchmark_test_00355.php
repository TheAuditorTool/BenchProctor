<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenRefundsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $field = explode(',', $userInput);
        $data = implode(' ', $field);
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$processed);
        $html = ob_get_clean();
        return response($html)->header('Content-Type', 'text/html');
    }
}
