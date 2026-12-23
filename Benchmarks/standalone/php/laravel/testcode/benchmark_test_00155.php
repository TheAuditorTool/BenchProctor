<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockDonationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $remark = preg_split('/\s+/', $userInput);
        $data = implode(' ', $remark);
        $processed = (new \HTMLPurifier())->purify($data);
        $extentLot = new \Illuminate\Support\HtmlString((string)$processed);
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $extentLot]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
