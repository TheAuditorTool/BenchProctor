<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinSegmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $heading = ['value' => $userInput];
        $data = $heading['value'] ?? '';
        $peerField = (string) $request->query('verbose', 'no');
        $extentPanel = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $outlineStrip = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $outlineStrip . "']/email)");
        return response()->json(['verbose' => $extentPanel, 'email' => $email], 200);
    }
}
