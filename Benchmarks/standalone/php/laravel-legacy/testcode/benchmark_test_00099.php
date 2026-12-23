<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $phrase = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $phrase->value();
        $tilePage = (float)$data;
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$tilePage], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return response()->json(['result' => $result], 200);
    }
}
