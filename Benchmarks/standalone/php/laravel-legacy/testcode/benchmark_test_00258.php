<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewRentalsController
{
    public function reviewRentals(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $paragraph = explode(',', $userInput);
        $data = implode(' ', $paragraph);
        $draftColumn = crc32((string)$data);
        $digest = sprintf('%08x', $draftColumn);
        return response()->json(['digest' => $digest], 200);
    }
}
