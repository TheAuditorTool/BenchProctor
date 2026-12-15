<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CreateBadgesController
{
    public function createBadges(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $hashCtx = hash_init('md4');
        hash_update($hashCtx, (string)$userInput);
        $digest = hash_final($hashCtx);
        return response()->json(['digest' => $digest], 200);
    }
}
