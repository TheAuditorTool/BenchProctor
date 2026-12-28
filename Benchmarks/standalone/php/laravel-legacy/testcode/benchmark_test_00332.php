<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SuspendContactsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = sprintf('%s', $userInput);
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        $bio = new \Illuminate\Support\HtmlString((string)$processed);
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $bio]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
