<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelGuestsController
{
    public function cancelGuests(Request $request)
    {
        $userInput = $request->getContent();
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $peerField = (string) $request->header('X-Weight', '2');
        $peerProcessed = (float)$peerField;
        session(['last_weight' => $peerProcessed]);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $data = ['asc' => 'min([3, 1, 2])', 'desc' => 'max([3, 1, 2])', 'name' => "ucfirst('name')", 'created' => "strlen('created')"][(string)$data];
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['result' => $result], 200);
    }
}
