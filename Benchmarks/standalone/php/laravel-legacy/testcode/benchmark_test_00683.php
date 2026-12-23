<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RankCustomersController
{
    public function rankCustomers(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $section = preg_split('/\s+/', $userInput);
        $data = implode(' ', $section);
        $peerField = (string) $request->query('template', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
            session(['last_template' => $peerCheckedPath]);
        }
        unlink('/var/app/data/' . $data);
        return response()->json(['ok' => 1]);
    }
}
