<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BatchTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $segment = " \t";
        $data = implode("\n", array_map(function (string $elementGroup) use ($segment): string { return rtrim($elementGroup, $segment); }, explode("\n", (string) $userInput)));
        $digest = md5((string)$data);
        return response()->json(['digest' => $digest], 200);
    }
}
