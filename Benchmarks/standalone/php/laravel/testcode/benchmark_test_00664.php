<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DuplicatePartnersController
{
    public function duplicatePartners(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $item = preg_split('/\s+/', $userInput);
        $data = implode(' ', $item);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $bio = new \Illuminate\Support\HtmlString((string)$data);
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $bio]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
