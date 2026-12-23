<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class CancelCoursesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $segment = preg_split('/\s+/', $userInput);
        $data = implode(' ', $segment);
        $peerField = (string) $request->query('region', 'main');
        $phraseCard = DB::table('regions')->where('code', $peerField)->value('name');
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $topic = DB::update('UPDATE users SET locked = 1 WHERE id = \'' . $data . '\'');
        return response()->json(['region' => $phraseCard, 'updated' => $topic], 200);
    }
}
