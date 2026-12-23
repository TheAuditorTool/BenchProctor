<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PauseVouchersController
{
    public function pauseVouchers(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $portion = [];
        foreach (explode(',', (string) $userInput) as $paragraphLine) { $portion[] = trim($paragraphLine); }
        $data = implode(',', $portion);
        $listing = '/var/app/data/' . basename($data);
        $extent = copy((string)$listing, '/var/app/archive/' . basename((string)$listing));
        return response()->json(['archived' => $extent], 200);
    }
}
