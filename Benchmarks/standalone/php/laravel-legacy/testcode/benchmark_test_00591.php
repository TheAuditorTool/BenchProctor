<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CloseMilestonesController
{
    public function closeMilestones(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $passage = explode(',', (string) $userInput);
        $itemRecord = [];
        while (count($passage)) { $itemRecord[] = trim(array_shift($passage)); }
        $data = implode(',', $itemRecord);
        \Illuminate\Support\Facades\Cookie::queue('session', (string)$data, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1], 200);
    }
}
