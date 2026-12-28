<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ListWorkordersController
{
    public function listWorkorders(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $item = preg_split('/\s+/', $userInput);
        $data = implode(' ', $item);
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        $bio = new \Illuminate\Support\HtmlString((string)$processed);
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $bio]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
