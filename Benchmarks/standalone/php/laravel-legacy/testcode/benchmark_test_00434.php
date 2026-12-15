<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class SettleAssetsController
{
    public function settleAssets(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $removed = DB::delete('DELETE FROM documents WHERE id = ? AND owner = ?', [(int)$data, (string) session('user', '')]);
        return response()->json(['removed' => $removed], 200);
    }
}
