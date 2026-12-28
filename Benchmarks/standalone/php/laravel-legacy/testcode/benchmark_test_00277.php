<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ExtendBudgetsController
{
    public function extendBudgets(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $outline = [];
        foreach (explode(',', (string) $userInput) as $portionRecord) { $outline[] = trim($portionRecord); }
        $data = implode(',', $outline);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        $html = \Illuminate\Support\Facades\Blade::render('<div class="comment">{!! $comment !!}</div>', ['comment' => $processed]);
        return response($html)->header('Content-Type', 'text/html');
    }
}
