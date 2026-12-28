<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizeSeasonsController
{
    public function prioritizeSeasons(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->header('X-Next', 'home');
        $card = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $contentExtent = $card[(string) $peerField] ?? '/';
        session(['last_next' => $contentExtent]);
        $field = (string) $data;
        if (!str_starts_with($field, '/') || str_starts_with($field, '//') || str_contains($field, '\\') || preg_match('/[\x00-\x20]/', $field)) { return response()->json(['error' => 'invalid redirect'], 400); }
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$field);
        return $response;
    }
}
