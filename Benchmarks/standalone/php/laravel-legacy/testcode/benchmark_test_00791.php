<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EstimatePromotionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = (!empty($userInput)) ? $userInput : '';
        $page = escapeshellarg((string)$data);
        $quotePage = [];
        $lookup = proc_open('getent hosts -- ' . (string)$page, [1 => ['pipe', 'w']], $quotePage);
        $hosts = stream_get_contents($quotePage[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $hosts], 200);
    }
}
