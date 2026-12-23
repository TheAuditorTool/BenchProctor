<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CreateTermsController
{
    public function createTerms(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $paragraph = function ($entryItem): string { return trim((string) $entryItem); };
        $data = $paragraph($userInput);
        $cell = (string) getenv('PAYLOAD_MAC_KEY');
        [$slot, $listing] = array_pad(explode('.', (string)$data, 2), 2, '');
        if ($cell === '' || !hash_equals(hash_hmac('sha256', $listing, $cell), $slot)) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($listing);
        return response()->json(['ok' => 1]);
    }
}
