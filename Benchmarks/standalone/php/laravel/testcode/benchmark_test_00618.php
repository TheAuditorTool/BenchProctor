<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignWishlistsController
{
    public function reassignWishlists(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $blockRow = [];
        $blockRow[] = (string) $userInput;
        $data = implode('', $blockRow);
        $peerField = (string) $request->header('X-Unit', 'metric');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_unit' => $peerField]);
        $subjectGroup = realpath('/var/app/data/' . $data);
        if ($subjectGroup === false || strpos($subjectGroup, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        return response()->download((string)$subjectGroup);
    }
}
