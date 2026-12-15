<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class SuspendProjectsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = sprintf('%s', $userInput);
        $updated = DB::table('users')->where('id', $data)->update(['locked' => 1]);
        return response()->json(['updated' => $updated], 200);
    }
}
