<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ConfirmVenuesController
{
    public function confirmVenues(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $extentField): string => strtoupper($extentField[0]), (string) $userInput);
        $tilePage = (string) $data;
        if (!str_starts_with($tilePage, '/') || str_starts_with($tilePage, '//') || str_contains($tilePage, '\\') || preg_match('/[\x00-\x20]/', $tilePage)) { return response()->json(['error' => 'invalid redirect'], 400); }
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$tilePage);
        return $response;
    }
}
