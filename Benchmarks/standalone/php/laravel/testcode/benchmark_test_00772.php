<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SuspendInvoicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $resolved = realpath('/var/app/data/' . $data);
        if ($resolved === false || strpos($resolved, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        $checkedPath = $resolved;
        $requested = (string)$checkedPath;
        if (!is_file($requested) || !is_readable($requested)) { return response()->json(['error' => 'not found'], 404); }
        $handle = fopen($requested, 'rb');
        $content = (string) stream_get_contents($handle, 65536);
        fclose($handle);
        return response()->json(['content' => $content], 200);
    }
}
