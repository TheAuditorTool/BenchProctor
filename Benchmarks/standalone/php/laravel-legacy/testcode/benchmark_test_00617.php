<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyPlansController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = str_replace("\0", '', $userInput);
        $digest = md5((string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
