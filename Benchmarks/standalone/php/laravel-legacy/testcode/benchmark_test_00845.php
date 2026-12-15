<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LockPromotionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $caption = (string) $request->query('caption', '');
        if ($caption !== '') { return response((new \HTMLPurifier())->purify($caption))->header('Content-Type', 'text/html'); }
        return response('<div>' . $data . '</div>')->header('Content-Type', 'text/html');
    }
}
