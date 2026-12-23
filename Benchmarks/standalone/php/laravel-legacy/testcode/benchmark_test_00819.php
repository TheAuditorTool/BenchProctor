<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->header('X-Next', '/orders');
        $note = (string) $peerField;
        if (!str_starts_with($note, '/') || str_starts_with($note, '//') || str_contains($note, '\\') || preg_match('/[\x00-\x20]/', $note)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_next' => $note]);
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }
}
