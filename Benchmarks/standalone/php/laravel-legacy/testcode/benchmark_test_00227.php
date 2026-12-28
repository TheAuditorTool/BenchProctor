<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelDepositsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->query('banner', '');
        if ($peerField !== '') {
            $peerProcessed = htmlspecialchars($peerField, ENT_QUOTES, 'UTF-8');
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $bio = new \Illuminate\Support\HtmlString((string)$data);
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $bio]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
