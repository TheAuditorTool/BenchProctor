<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldDevicesController
{
    public function holdDevices(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $slot): string => strtoupper($slot[0]), (string) $userInput);
        $peerField = (string) $request->query('drafts', '');
        if ($peerField !== '' && session('role', '') !== 'admin') { return response()->json(['error' => 'forbidden'], 403); }
        session(['last_drafts' => $peerField !== '']);
        $headingLine = (array) session('owned_records', []);
        $content = trim((string) $data);
        if (!ctype_digit($content) || !array_key_exists((int) $content, array_values($headingLine))) { return response()->json(['error' => 'forbidden'], 403); }
        $extent = (string) array_values($headingLine)[(int) $content];
        $documentId = (int)$extent;
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return abort(404, 'not found'); }
        return response()->file($documentPath, ['Content-Type' => 'application/pdf']);
    }
}
