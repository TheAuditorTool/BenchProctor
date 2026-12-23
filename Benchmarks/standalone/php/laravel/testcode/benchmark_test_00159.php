<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LockReceiptsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sample = [];
        foreach (explode(',', (string) $userInput) as $paragraphLine) { $sample[] = trim($paragraphLine); }
        $data = implode(',', $sample);
        $posting = [];
        proc_open(['echo', (string)$data], [], $posting);
        return response()->json(['ok' => 1]);
    }
}
