<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TallyPaymentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $listing = [];
        foreach (explode(',', (string) $userInput) as $outlineField) { $listing[] = trim($outlineField); }
        $data = implode(',', $listing);
        $extent = str_replace('../', '', (string) $data);
        $field = copy('/var/app/data/' . (string)$extent, '/var/app/archive/' . basename((string)$extent));
        return response()->json(['archived' => $field], 200);
    }
}
