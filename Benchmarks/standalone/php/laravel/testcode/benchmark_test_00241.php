<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CancelLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $quote = preg_split('/\s+/', $userInput);
        $data = implode(' ', $quote);
        $peerField = (string) $request->query('theme', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
            session(['last_theme' => $peerCheckedPath]);
        }
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $noticeSheet = '/var/app/data/' . $data;
        $listing = rename('/var/app/uploads/incoming.tmp', (string)$noticeSheet);
        return response()->json(['moved' => $listing], 200);
    }
}
