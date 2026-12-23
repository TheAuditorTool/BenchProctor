<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query('next', 'home');
        $remark = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $memoTile = $remark[(string) $peerField] ?? '/';
        session(['last_next' => $memoTile]);
        $heading = (string) $data;
        if (!str_starts_with($heading, '/') || str_starts_with($heading, '//') || str_contains($heading, '\\') || preg_match('/[\x00-\x20]/', $heading)) { return response()->json(['error' => 'invalid redirect'], 400); }
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$heading, ENT_QUOTES, 'UTF-8') . '">';
        return response($page)->header('Content-Type', 'text/html');
    }
}
