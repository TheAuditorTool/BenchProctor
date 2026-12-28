<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ArchiveTermsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $recordCard = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $recordCard->value();
        $records = (int) $data;
        $itemColumn = $records * 16;
        if (!is_int($itemColumn)) { return response()->json(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", $itemColumn);
        return response()->json(['frame_bytes' => strlen($frame)], 200);
    }
}
