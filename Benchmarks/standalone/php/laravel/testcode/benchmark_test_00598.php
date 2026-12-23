<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CloseCreditsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $panel = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($panel) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $panelUnit = crc32((string)$data);
        $digest = sprintf('%08x', $panelUnit);
        return response()->json(['digest' => $digest], 200);
    }
}
