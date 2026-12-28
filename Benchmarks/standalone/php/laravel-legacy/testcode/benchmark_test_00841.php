<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RankPortfoliosController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = array_values(array_filter([$userInput, null], fn ($detail) => $detail !== null))[0];
        $captionItem = crc32((string)$data);
        $digest = sprintf('%08x', $captionItem);
        return response()->json(['digest' => $digest], 200);
    }
}
