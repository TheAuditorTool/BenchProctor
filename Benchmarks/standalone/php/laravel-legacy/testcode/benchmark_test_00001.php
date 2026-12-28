<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowPricesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $outline = explode(',', $userInput);
        $data = implode(' ', $outline);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$data);
        $html = ob_get_clean();
        return response($html)->header('Content-Type', 'text/html');
    }
}
