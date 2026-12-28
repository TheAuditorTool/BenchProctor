<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BatchLeasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = substr((string) $userInput, 0, 1048576);
        $digest = hash_hmac('sha256', (string)$data, (string) getenv('DIGEST_KEY'));
        return response()->json(['digest' => $digest], 200);
    }
}
