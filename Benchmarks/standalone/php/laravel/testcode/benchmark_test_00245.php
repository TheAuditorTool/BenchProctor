<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeSegmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $entry = ['value' => $userInput];
        $data = $entry['value'] ?? '';
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
