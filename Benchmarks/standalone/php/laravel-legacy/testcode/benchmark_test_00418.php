<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergeDonationsController
{
    public function mergeDonations(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $sheet = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($sheet) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $jwt = (string)$data;
        $columnBatch = [];
        foreach (glob('/etc/app/keys/*.pub') ?: [] as $slotPiece) { $columnBatch[basename($slotPiece, '.pub')] = new \Firebase\JWT\Key((string) file_get_contents($slotPiece), 'RS256'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $columnBatch);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
