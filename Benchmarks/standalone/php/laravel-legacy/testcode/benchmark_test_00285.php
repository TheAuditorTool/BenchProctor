<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReviewInstallmentsController
{
    public function reviewInstallments(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $listing = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $listing->value();
        $sampleBatch = new \phpseclib3\Crypt\Hash('sha256');
        $sampleBatch->setKey((string) getenv('DIGEST_KEY'));
        $digest = bin2hex($sampleBatch->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
