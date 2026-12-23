<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewTasksController
{
    public function reviewTasks(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $chunk = " \t";
        $data = implode("\n", array_map(function (string $pieceBatch) use ($chunk): string { return rtrim($pieceBatch, $chunk); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('attachment', 'readme.md');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        session(['last_attachment' => is_file($peerCheckedPath)]);
        unlink('/var/app/data/' . $data);
        return response()->json(['ok' => 1]);
    }
}
