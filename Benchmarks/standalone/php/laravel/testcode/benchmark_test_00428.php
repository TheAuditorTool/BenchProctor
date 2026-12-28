<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ListFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $row = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $row->value();
        $digest = sha1((string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
