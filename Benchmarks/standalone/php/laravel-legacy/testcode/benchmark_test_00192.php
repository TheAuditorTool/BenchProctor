<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeAddressesController
{
    public function resumeAddresses(Request $request)
    {
        $userInput = $request->getContent();
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $peerField = (string) $request->header('X-Weight', '2');
        $peerProcessed = (float)$peerField;
        session(['last_weight' => $peerProcessed]);
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['result' => $result], 200);
    }
}
