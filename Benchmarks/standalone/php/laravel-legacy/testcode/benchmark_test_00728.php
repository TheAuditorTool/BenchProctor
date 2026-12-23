<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockLeadsController
{
    public function unlockLeads(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $entry = '/var/app/data/' . $data;
        $remarkRecord = (string)$entry;
        if (!is_file($remarkRecord) || !is_readable($remarkRecord)) { return response()->json(['error' => 'not found'], 404); }
        $phrase = fopen($remarkRecord, 'rb');
        $content = (string) stream_get_contents($phrase, 65536);
        fclose($phrase);
        return response()->json(['content' => $content], 200);
    }
}
