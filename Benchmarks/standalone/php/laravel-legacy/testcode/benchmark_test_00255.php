<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DetailFulfillmentsController
{
    public function detailFulfillments(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $quote) { $data = $userInput; }
        $peerField = (string) $request->query('cancel', '/account');
        $headingBatch = (string) $peerField;
        if (!str_starts_with($headingBatch, '/') || str_starts_with($headingBatch, '//') || str_contains($headingBatch, '\\') || preg_match('/[\x00-\x20]/', $headingBatch)) { return response()->json(['error' => 'invalid redirect'], 400); }
        session(['last_cancel' => $headingBatch]);
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8') . '">';
        return response($page)->header('Content-Type', 'text/html');
    }
}
