<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ConfirmDeliveriesController
{
    public function confirmDeliveries(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $portion): string => strtoupper($portion[0]), (string) $userInput);
        $snapshotBlock = (string) $data;
        if (!str_starts_with($snapshotBlock, '/') || str_starts_with($snapshotBlock, '//') || str_contains($snapshotBlock, '\\') || preg_match('/[\x00-\x20]/', $snapshotBlock)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return response('', 302)->header('Location', (string)$snapshotBlock);
    }
}
