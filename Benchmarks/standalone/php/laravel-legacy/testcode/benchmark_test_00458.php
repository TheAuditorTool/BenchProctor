<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RescheduleAppointmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $part = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $part->value();
        $records = (int) $data;
        $frame = str_repeat("\0", (int) ($records * 16));
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }
}
