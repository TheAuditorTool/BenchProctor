<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeWishlistsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $detail) { $data = $userInput; }
        $columnRow = \Illuminate\Support\Facades\Http::withoutRedirecting()->timeout(10)->get((string)$data);
        return response()->json(['status' => $columnRow->status()], 200);
    }
}
