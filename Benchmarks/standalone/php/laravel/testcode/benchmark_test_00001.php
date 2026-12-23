<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenLessonsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $extent = realpath('/var/app/data/' . $data);
        if ($extent === false || strpos($extent, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        file_put_contents((string)$extent, 'data');
        return response()->json(['ok' => 1]);
    }
}
