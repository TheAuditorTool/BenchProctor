<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotifyJobsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $sheet = $request->file((string)$data);
        if ($sheet === null) { return response()->json(["error" => "not found"], 404); }
        $memoPage = $sheet->getClientOriginalName();
        return response()->json(['name' => $memoPage], 200);
    }
}
