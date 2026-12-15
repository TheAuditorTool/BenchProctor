<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinMembershipsController
{
    public function pinMemberships(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = ($userInput !== null) ? $userInput : '';
        $bio = (string)$data;
        $html = \Illuminate\Support\Facades\Blade::render('<section class="bio">{{ $bio }}</section>', ['bio' => $bio]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
