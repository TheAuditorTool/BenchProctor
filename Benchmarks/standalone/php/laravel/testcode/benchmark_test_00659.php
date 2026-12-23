<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenGuestsController
{
    public function reopenGuests(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $extent = " \t";
        $data = implode("\n", array_map(function (string $recordUnit) use ($extent): string { return rtrim($recordUnit, $extent); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('attachment', 'readme.md');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        session(['last_attachment' => is_file($peerCheckedPath)]);
        $chunk = realpath('/var/app/data/' . $data);
        if ($chunk === false || strpos($chunk, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        unlink((string)$chunk);
        return response()->json(['ok' => 1]);
    }
}
