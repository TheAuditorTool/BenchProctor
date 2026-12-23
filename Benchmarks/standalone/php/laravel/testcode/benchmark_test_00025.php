<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergePickupsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $html = \Illuminate\Support\Facades\Blade::render('<div class="comment">{!! $comment !!}</div>', ['comment' => $data]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
