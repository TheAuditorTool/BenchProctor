<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MergeGuestsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $remark = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $remark->value();
        $panelRecord = str_replace('../', '', (string) $data);
        $requested = '/var/app/data/' . (string)$panelRecord;
        if (!is_file($requested) || !is_readable($requested)) { return response()->json(['error' => 'not found'], 404); }
        $handle = fopen($requested, 'rb');
        $content = (string) stream_get_contents($handle, 65536);
        fclose($handle);
        return response()->json(['content' => $content], 200);
    }
}
