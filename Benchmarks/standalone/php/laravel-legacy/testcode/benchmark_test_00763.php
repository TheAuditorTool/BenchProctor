<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizeWorkordersController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $entry = ['value' => $userInput];
        $data = $entry['value'] ?? '';
        $peerField = (string) $request->header('X-Locale', 'en');
        \Illuminate\Support\Facades\Cookie::queue('locale', $peerField, 525600, '/', null, true, true, false, 'lax');
        return response()->json(['ok' => 1])->cookie('session', (string)$data, 0, '/', null, true, true, false, 'Strict');
    }
}
