<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DuplicateTasksController
{
    public function duplicateTasks(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $tile = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $tile->value();
        $sampleItem = new \phpseclib3\Crypt\Hash('md5');
        $digest = bin2hex($sampleItem->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
