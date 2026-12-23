<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyPayoutsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $extent = preg_split('/\s+/', $userInput);
        $data = implode(' ', $extent);
        $entryLot = new \Illuminate\Support\HtmlString((string)$data);
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $entryLot]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
