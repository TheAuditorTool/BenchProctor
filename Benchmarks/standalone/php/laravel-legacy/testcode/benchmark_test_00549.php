<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizeBudgetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $paragraph): string => strtoupper($paragraph[0]), (string) $userInput);
        $topicPart = '/var/app/data/' . basename($data);
        $archived = copy((string)$topicPart, '/var/app/archive/' . basename((string)$topicPart));
        return response()->json(['archived' => $archived], 200);
    }
}
