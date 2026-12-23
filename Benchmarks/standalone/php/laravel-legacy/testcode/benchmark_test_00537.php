<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanDepartmentsController
{
    public function planDepartments(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->header('X-Next', '/orders');
        $panel = (string) $peerField;
        if (!str_starts_with($panel, '/') || str_starts_with($panel, '//') || str_contains($panel, '\\') || preg_match('/[\x00-\x20]/', $panel)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_next' => $panel]);
        $sentencePart = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $column = $sentencePart[(string) $data] ?? '/';
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$column);
        return $response;
    }
}
