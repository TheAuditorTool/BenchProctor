<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CreateForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $detail = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $detail['value'];
        $subjectStrip = crc32((string)$data);
        $digest = sprintf('%08x', $subjectStrip);
        return response()->json(['digest' => $digest], 200);
    }
}
