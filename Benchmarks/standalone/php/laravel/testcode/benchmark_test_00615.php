<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReservePrescriptionsController
{
    public function reservePrescriptions(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $caption = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $caption->payload;
        $contentExtent = realpath('/var/app/data/' . $data);
        if ($contentExtent === false || strpos($contentExtent, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        unlink((string)$contentExtent);
        return response()->json(['ok' => 1]);
    }
}
