<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CreateLeadsController
{
    public function createLeads(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $row): string => strtoupper($row[0]), (string) $userInput);
        $cellSheet = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $column = $cellSheet->post((string)$data, ['json' => ['event' => 'export.ready']]);
        return response()->json(['delivered' => $column->getStatusCode()], 200);
    }
}
