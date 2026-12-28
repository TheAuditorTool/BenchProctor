<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CreateMenusController
{
    public function createMenus(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $itemColumn): string => strtoupper($itemColumn[0]), (string) $userInput);
        $peerField = (string) $request->query('view', 'created');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_view' => $peerField]);
        $listingLine = (float)$data;
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $listingLine);
        return response()->json(['ok' => 1]);
    }
}
