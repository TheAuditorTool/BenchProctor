<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SuspendAgreementsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $entry = realpath('/var/app/data/' . $data);
        if ($entry === false || strpos($entry, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        $sectionTile = (string)$entry;
        if (!is_file($sectionTile) || !is_readable($sectionTile)) { return response()->json(['error' => 'not found'], 404); }
        $card = fopen($sectionTile, 'rb');
        $content = (string) stream_get_contents($card, 65536);
        fclose($card);
        return response()->json(['content' => $content], 200);
    }
}
