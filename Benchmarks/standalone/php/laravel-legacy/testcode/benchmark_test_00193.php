<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeDiscountsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $outline = [];
        foreach (explode(',', (string) $userInput) as $titleBatch) { $outline[] = trim($titleBatch); }
        $data = implode(',', $outline);
        if (!preg_match('#^[\\w\\s.,:=@/-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        logger()->info('action=' . (string)$data);
        return response()->json(['ok' => 1]);
    }
}
