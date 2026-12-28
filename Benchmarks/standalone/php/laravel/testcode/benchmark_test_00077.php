<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ListTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $contentExtent): string => strtoupper($contentExtent[0]), (string) $userInput);
        $cellSheet = (int)$data;
        $rows = DB::table('users')->whereRaw('id = \'' . $cellSheet . '\'')->get();
        return response()->json(['rows' => $rows], 200);
    }
}
