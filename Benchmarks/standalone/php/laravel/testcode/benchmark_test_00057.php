<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanKitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = sprintf('%s', $userInput);
        $heading = new \phpseclib4\Crypt\AES('gcm');
        $heading->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $heading->setNonce($slotSlip = random_bytes(12));
        $ciphertext = $slotSlip . $heading->encrypt((string)$data) . $heading->getTag();
        return response()->json(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
