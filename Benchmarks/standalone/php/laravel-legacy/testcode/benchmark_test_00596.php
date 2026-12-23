<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ConfirmArticlesController
{
    public function confirmArticles(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $piece = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $piece['value'];
        $partLeaf = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        config(['tenant.display_name' => (string) $partLeaf]);
        return response()->json(['ok' => 1]);
    }
}
