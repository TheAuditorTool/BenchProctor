<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CancelInstallmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $block = [];
        $block[] = (string) $userInput;
        $data = implode('', $block);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $captionBlock = copy('/var/app/data/' . (string)$data, '/var/app/archive/' . basename((string)$data));
        return response()->json(['archived' => $captionBlock], 200);
    }
}
