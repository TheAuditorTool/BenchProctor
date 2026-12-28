<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class SuspendCreditsController
{
    public function suspendCredits(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $paragraph = function ($itemLine): string { return trim((string) $itemLine); };
        $data = $paragraph($userInput);
        $updated = DB::update('UPDATE users SET locked = 1 WHERE id = ?', [$data]);
        return response()->json(['updated' => $updated], 200);
    }
}
