<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizeBadgesController
{
    public function prioritizeBadges(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $passage = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $passage['value'];
        $peerField = (string) $request->query('sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $paragraphLeaf = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        logger()->info('action=' . (string)$paragraphLeaf);
        return response()->json(['sort' => $peerField, 'ok' => 1]);
    }
}
