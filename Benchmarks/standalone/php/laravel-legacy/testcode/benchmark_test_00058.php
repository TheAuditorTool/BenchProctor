<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TallyReceiptsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $panel = " \t";
        $data = implode("\n", array_map(function (string $sentencePart) use ($panel): string { return rtrim($sentencePart, $panel); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('region', 'north');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_region' => $peerField]);
        $bio = new \Illuminate\Support\HtmlString((string)$data);
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $bio]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
