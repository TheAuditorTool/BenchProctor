<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizePartnersController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        [$data] = explode("\0", (string) $userInput, 2);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$data);
        return response()->json(['ok' => 1]);
    }
}
