<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishChannelsController
{
    public function publishChannels(Request $request)
    {
        $userInput = $request->getContent();
        $data = substr((string) $userInput, 0, 1048576);
        $text = (string)$data;
        if (strlen($text) > 0 && in_array($text[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $text = "'" . $text;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $text) . '",data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
