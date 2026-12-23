<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeWarrantiesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->header('X-Layout', 'wide');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-layout', $peerField, 525600, '/', null, true, true, false, 'lax');
        $response = response()->json(['ok' => 1]);
        $response->header('Set-Cookie', '__Host-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        return $response;
    }
}
