<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UpdateDepositsController
{
    public function __invoke(Request $request)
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
        $content = file_get_contents('/var/app/data/' . (string)$data);
        return response()->json(['content' => $content], 200);
    }
}
