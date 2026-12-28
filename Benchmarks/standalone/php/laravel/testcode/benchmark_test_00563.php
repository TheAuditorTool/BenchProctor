<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanContactsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $section = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $sentenceRow = $section[(string) $userInput] ?? 'https://api.corp.lan/health';
        file_get_contents((string)$sentenceRow, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return response()->json(['ok' => 1]);
    }
}
