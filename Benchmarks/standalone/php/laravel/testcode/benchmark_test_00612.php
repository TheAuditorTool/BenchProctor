<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendFleetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->header('X-Caption', '');
        if ($peerField !== '') {
            return response(\Illuminate\Support\Facades\Blade::render('<h2>{{ $heading }}</h2>', ['heading' => $peerField]))->header('Content-Type', 'text/html');
        }
        ob_start();
        printf('<section class="bio">%s</section>', (string)$data);
        $html = ob_get_clean();
        return response($html)->header('Content-Type', 'text/html');
    }
}
