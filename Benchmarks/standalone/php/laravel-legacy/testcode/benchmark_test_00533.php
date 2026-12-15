<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $digest = hash_hmac('sha256', (string)$userInput, (string) getenv('DIGEST_KEY'));
        return response()->json(['digest' => $digest], 200);
    }
}
