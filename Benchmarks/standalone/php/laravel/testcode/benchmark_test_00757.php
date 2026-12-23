<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowItinerariesController
{
    public function showItineraries(Request $request)
    {
        $userInput = $request->getContent();
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$data);
        $html = ob_get_clean();
        return response($html)->header('Content-Type', 'text/html');
    }
}
