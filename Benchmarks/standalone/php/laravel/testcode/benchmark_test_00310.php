<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizeCollectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = vsprintf('%1$s', [$userInput]);
        $page = realpath('/var/app/data/' . $data);
        if ($page === false || strpos($page, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        file_put_contents((string)$page, 'data');
        return response()->json(['ok' => 1]);
    }
}
