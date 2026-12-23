<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeBookingsController
{
    public function prioritizeBookings(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $segment = new \phpseclib4\Crypt\Hash('sha256');
        $segment->setKey((string) getenv('DIGEST_KEY'));
        $digest = bin2hex($segment->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
