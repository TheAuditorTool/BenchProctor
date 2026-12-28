<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PublishTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $entry = explode(',', $userInput);
        $data = implode(' ', $entry);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        return response('<div>' . $processed . '</div>')->header('Content-Type', 'text/html');
    }
}
