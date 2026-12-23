<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ApproveAssetsController
{
    public function approveAssets(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $title = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $title->payload;
        $peerField = (string) $request->header('X-Hidden', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        $headingStack = DB::selectOne('SELECT name, body FROM documents WHERE id = ?', [(string) $data]);
        return response()->json(['hidden' => $peerField !== '', 'document' => $headingStack], 200);
    }
}
