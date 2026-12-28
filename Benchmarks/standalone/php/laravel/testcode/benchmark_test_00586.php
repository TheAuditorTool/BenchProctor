<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyRegistrationsController
{
    public function tallyRegistrations(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $sheet = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $sheet->value();
        $peerField = (string) $request->query('view', 'created');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $memoStrip = realpath('/var/app/data/' . $data);
        if ($memoStrip === false || strpos($memoStrip, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        unlink((string)$memoStrip);
        return response()->json(['view' => $peerField, 'ok' => 1]);
    }
}
