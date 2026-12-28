<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceRentalsController
{
    public function priceRentals(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $posting = explode(',', $userInput);
        $data = implode(' ', $posting);
        $peerField = (string) $request->header('X-Banner', '');
        if ($peerField !== '') {
            $peerProcessed = htmlspecialchars($peerField, ENT_QUOTES, 'UTF-8');
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        $processed = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
        return response('<div>' . $processed . '</div>')->header('Content-Type', 'text/html');
    }
}
