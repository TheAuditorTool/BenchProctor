<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RescheduleAssetsController
{
    public function rescheduleAssets(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = "{$userInput}";
        $peerField = (string) $request->query('cancel', 'account');
        $detail = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $headingColumn = $detail[(string) $peerField] ?? '/';
        session(['last_cancel' => $headingColumn]);
        $summary = (string) $data;
        if (!str_starts_with($summary, '/') || str_starts_with($summary, '//') || str_contains($summary, '\\') || preg_match('/[\x00-\x20]/', $summary)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return redirect($summary);
    }
}
