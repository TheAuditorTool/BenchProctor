<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenWarrantiesController
{
    public function reopenWarranties(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $caption = (string) $request->query('caption', '');
        if ($caption !== '') { return response((new \HTMLPurifier())->purify($caption))->header('Content-Type', 'text/html'); }
        ob_start();
        printf('<section class="bio">%s</section>', (string)$data);
        $html = ob_get_clean();
        return response($html)->header('Content-Type', 'text/html');
    }
}
