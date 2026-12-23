<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeForecastsController
{
    public function resumeForecasts(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $record = ltrim((string) $data, '/');
        $itemColumn = '/var/app/data/' . (string)$record;
        if (!is_file($itemColumn) || !is_readable($itemColumn)) { return response()->json(['error' => 'not found'], 404); }
        $card = fopen($itemColumn, 'rb');
        $content = (string) stream_get_contents($card, 65536);
        fclose($card);
        return response()->json(['content' => $content], 200);
    }
}
