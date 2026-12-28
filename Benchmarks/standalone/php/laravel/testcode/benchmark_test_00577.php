<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockEventsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $topicLot = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $topicLot->value();
        $cellTile = (float)$data;
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $cellTile . "']/email)");
        return response()->json(['email' => $email], 200);
    }
}
