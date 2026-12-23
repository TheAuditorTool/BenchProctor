<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceLeasesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $parts = [];
        foreach (explode(',', (string) $userInput) as $record) { $parts[] = trim($record); }
        $data = implode(',', $parts);
        $peerField = (string) $request->header('X-Theme', 'config.json');
        if (!in_array((string)$peerField, ['config.json', 'index.html', 'readme.md'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $peerCheckedPath = '/var/app/data/' . $peerField;
        session(['last_theme' => is_file($peerCheckedPath)]);
        return response()->download('/var/app/data/' . (string)$data);
    }
}
