<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowRewardsController
{
    public function showRewards(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $data = vsprintf('%1$s', [$userInput]);
        $caption = (string) $request->query('caption', '');
        if ($caption !== '') { return response((new \HTMLPurifier())->purify($caption))->header('Content-Type', 'text/html'); }
        ob_start();
        printf('<section class="bio">%s</section>', (string)$data);
        $html = ob_get_clean();
        return response($html)->header('Content-Type', 'text/html');
    }
}
