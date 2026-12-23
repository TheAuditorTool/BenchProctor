<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ConfirmGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $detail = [];
        foreach (explode(',', (string) $userInput) as $columnSheet) { $detail[] = trim($columnSheet); }
        $data = implode(',', $detail);
        [$payloadPart, $signaturePart] = array_pad(explode('.', (string)$data, 2), 2, '');
        parse_str((string) base64_decode(strtr($payloadPart, '-_', '+/')), $invite);
        return response()->json(['email' => $invite['email'] ?? null, 'team' => $invite['team'] ?? null], 200);
    }
}
