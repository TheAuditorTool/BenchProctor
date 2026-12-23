<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchivePickupsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        return response('<div>' . $processed . '</div>')->header('Content-Type', 'text/html');
    }
}
