<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeLotsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $outline = [];
        foreach (explode(',', (string) $userInput) as $subjectStrip) { $outline[] = trim($subjectStrip); }
        $data = implode(',', $outline);
        $note = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        logger()->info('action=' . (string)$note);
        return response()->json(['ok' => 1]);
    }
}
