<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishStoresController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $sheet = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $sheet->payload;
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        file_put_contents('/var/uploads/' . $data, 'data');
        return response()->json(['ok' => 1]);
    }
}
