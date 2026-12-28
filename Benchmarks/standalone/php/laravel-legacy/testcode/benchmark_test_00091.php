<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankToursController
{
    public function rankTours(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $extent = explode(',', (string) $userInput);
        $draftLine = [];
        while (count($extent)) { $draftLine[] = trim(array_shift($extent)); }
        $data = implode(',', $draftLine);
        return response()->download('/var/app/data/' . (string)$data);
    }
}
