<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveCartsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $page = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $page->value();
        $peerField = (string) $request->query('view', 'created');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        unlink('/var/app/data/' . $data);
        return response()->json(['view' => $peerField, 'ok' => 1]);
    }
}
