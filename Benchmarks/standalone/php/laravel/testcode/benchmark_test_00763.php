<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ListVenuesController
{
    public function listVenues(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = str_replace("\0", '', $userInput);
        $hasher = new \phpseclib4\Crypt\Hash('sha256');
        $hasher->setKey((string) getenv('DIGEST_KEY'));
        $digest = bin2hex($hasher->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
