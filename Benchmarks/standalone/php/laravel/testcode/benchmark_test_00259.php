<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowBookingsController
{
    public function showBookings(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $hasher = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($hasher->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
