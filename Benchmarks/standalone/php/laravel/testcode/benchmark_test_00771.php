<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishDevicesController
{
    public function publishDevices(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $caption = realpath('/var/app/data/' . $data);
        if ($caption === false || strpos($caption, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        $outlineExtent = copy((string)$caption, '/var/app/archive/' . basename((string)$caption));
        return response()->json(['archived' => $outlineExtent], 200);
    }
}
