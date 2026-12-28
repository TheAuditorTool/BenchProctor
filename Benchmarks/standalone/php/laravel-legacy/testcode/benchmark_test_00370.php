<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyBenefitsController
{
    public function notifyBenefits(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $remark = function ($paragraphCard): string { return trim((string) $paragraphCard); };
        $data = $remark($userInput);
        $peerField = (string) $request->query('template', 'index.html');
        if (!in_array((string)$peerField, ['config.json', 'index.html', 'readme.md'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $peerCheckedPath = '/var/app/data/' . $peerField;
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $requested = '/var/app/data/' . (string)$data;
        if (!is_file($requested) || !is_readable($requested)) { return response()->json(['error' => 'not found'], 404); }
        $handle = fopen($requested, 'rb');
        $content = (string) stream_get_contents($handle, 65536);
        fclose($handle);
        return response()->json(['template' => is_file($peerCheckedPath), 'content' => $content], 200);
    }
}
