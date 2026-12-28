<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmPickupsController
{
    public function confirmPickups(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $peerField = (string) $request->query('attachment', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
            session(['last_attachment' => $peerCheckedPath]);
        }
        $partRow = realpath('/var/app/data/' . $data);
        if ($partRow === false || strpos($partRow, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        $content = file_get_contents($partRow);
        return response()->json(['content' => $content], 200);
    }
}
