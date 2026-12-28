<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackChannelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $notice = [];
        $notice[] = (string) $userInput;
        $data = implode('', $notice);
        $noteSheet = ltrim((string) $data, '/');
        $content = file_get_contents('/var/app/data/' . (string)$noteSheet);
        return response()->json(['content' => $content], 200);
    }
}
