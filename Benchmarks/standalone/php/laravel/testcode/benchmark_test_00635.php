<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DetailPayoutsController
{
    public function detailPayouts(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $field = preg_split('/\s+/', $userInput);
        $data = implode(' ', $field);
        $peerField = (string) $request->query('theme', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
            session(['last_theme' => $peerCheckedPath]);
        }
        $quotePanel = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$data);
        return response()->json(['moved' => $quotePanel], 200);
    }
}
