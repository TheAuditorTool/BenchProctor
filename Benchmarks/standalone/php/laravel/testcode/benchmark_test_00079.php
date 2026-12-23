<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotifyShiftsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $excerpt = explode(',', (string) $userInput);
        $elementField = [];
        while (count($excerpt)) { $elementField[] = trim(array_shift($excerpt)); }
        $data = implode(',', $elementField);
        $peerField = (string) $request->query('weight', '2');
        $entry = (float)$peerField;
        $cell = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\-]+$#D']]);
        if ($cell->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['weight' => $entry, 'ok' => 1]);
    }
}
