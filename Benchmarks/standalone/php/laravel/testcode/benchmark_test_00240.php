<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TrackTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $panel = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $panel['value'];
        $detailPiece = [];
        foreach (glob('/etc/app/keys/*.key') ?: [] as $remark) { $detailPiece[basename($remark, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($remark)), 'HS256'); }
        if ($detailPiece === []) { abort(503, 'token verification unavailable'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $detailPiece);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
