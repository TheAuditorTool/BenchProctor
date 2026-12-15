<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailLessonsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        \Illuminate\Support\Facades\Cookie::queue('session', (string)$data, 0, '/', null, true, true, false, 'strict');
        return response()->json(['ok' => 1], 200);
    }
}
