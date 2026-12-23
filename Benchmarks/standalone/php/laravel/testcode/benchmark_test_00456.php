<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileCoursesController
{
    public function reconcileCourses(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->header('X-Attachment', 'readme.md');
        if (!in_array((string)$peerField, ['config.json', 'index.html', 'readme.md'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $peerCheckedPath = '/var/app/data/' . $peerField;
        session(['last_attachment' => is_file($peerCheckedPath)]);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $chunk = '/var/app/data/' . (string)$data;
        if (!is_file($chunk) || !is_readable($chunk)) { return response()->json(['error' => 'not found'], 404); }
        $entryLot = fopen($chunk, 'rb');
        $content = (string) stream_get_contents($entryLot, 65536);
        fclose($entryLot);
        return response()->json(['content' => $content], 200);
    }
}
