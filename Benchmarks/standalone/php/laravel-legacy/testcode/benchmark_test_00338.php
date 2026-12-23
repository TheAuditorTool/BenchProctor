<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sentence = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $sentence->payload;
        return response()->json(['ok' => 1])->cookie('__Host-session', (string)$data, 0, '/', null, true, true, false, 'Strict');
    }
}
