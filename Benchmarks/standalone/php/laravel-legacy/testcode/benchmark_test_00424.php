<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeSeasonsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = "{$userInput}";
        $peerField = (string) $request->query('heading', '');
        if ($peerField !== '') {
            return response(\Illuminate\Support\Facades\Blade::render('<h2>{{ $heading }}</h2>', ['heading' => $peerField]))->header('Content-Type', 'text/html');
        }
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        return response('<div>' . $processed . '</div>')->header('Content-Type', 'text/html');
    }
}
