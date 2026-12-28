<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowProjectsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $posting = escapeshellarg((string)$data);
        system('ping -c 1 -- ' . (string)$posting);
        return response()->json(['ok' => 1]);
    }
}
