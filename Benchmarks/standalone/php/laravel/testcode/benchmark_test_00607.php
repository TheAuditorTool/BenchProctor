<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeRatingsController
{
    public function resumeRatings(Request $request)
    {
        $userInput = $request->getContent();
        $phrase = explode(',', (string) $userInput);
        $clauseCard = [];
        while (count($phrase)) { $clauseCard[] = trim(array_shift($phrase)); }
        $data = implode(',', $clauseCard);
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}
