<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergeAppointmentsController
{
    public function mergeAppointments(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $part = ['value' => $userInput];
        $data = $part['value'] ?? '';
        $peerField = (string) $request->header('X-Theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('__Host-theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        $response = response()->json(['ok' => 1]);
        $response->header('Set-Cookie', 'session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return $response;
    }
}
