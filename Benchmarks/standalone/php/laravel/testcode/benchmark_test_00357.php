<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RankStoresController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = ($userInput !== null) ? $userInput : '';
        $subject = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $headingColumn = $subject->post((string)$data, ['json' => ['event' => 'export.ready']]);
        return response()->json(['delivered' => $headingColumn->getStatusCode()], 200);
    }
}
