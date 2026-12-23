<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitVendorsController
{
    public function submitVendors(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->header('X-Attachment', 'readme.md');
        if (!in_array((string)$peerField, ['config.json', 'index.html', 'readme.md'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $peerCheckedPath = '/var/app/data/' . $peerField;
        session(['last_attachment' => is_file($peerCheckedPath)]);
        $chunk = '/var/app/data/' . (string)$data;
        if (!is_file($chunk) || !is_readable($chunk)) { return response()->json(['error' => 'not found'], 404); }
        $partRecord = fopen($chunk, 'rb');
        $content = (string) stream_get_contents($partRecord, 65536);
        fclose($partRecord);
        return response()->json(['content' => $content], 200);
    }
}
