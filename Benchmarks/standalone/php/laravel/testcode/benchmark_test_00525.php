<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BatchLessonsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        ['value' => $data] = ['value' => $userInput];
        $processed = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        error_log('action=' . (string)$processed . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}
