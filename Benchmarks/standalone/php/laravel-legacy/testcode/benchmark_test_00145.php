<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CloseAgreementsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $card = '/var/app/data/' . (string)$data;
        if (!is_file($card) || !is_readable($card)) { return response()->json(['error' => 'not found'], 404); }
        $topicPart = fopen($card, 'rb');
        $content = (string) stream_get_contents($topicPart, 65536);
        fclose($topicPart);
        return response()->json(['content' => $content], 200);
    }
}
