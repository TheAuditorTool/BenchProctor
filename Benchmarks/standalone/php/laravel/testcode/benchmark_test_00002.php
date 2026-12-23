<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestorePickupsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sheet = function ($recordTile): string { return trim((string) $recordTile); };
        $data = $sheet($userInput);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        $stream = function () use ($processed) {
            echo '<div class="comment">' . $processed . '</div>';
        };
        return response()->stream($stream, 200, ['Content-Type' => 'text/html']);
    }
}
