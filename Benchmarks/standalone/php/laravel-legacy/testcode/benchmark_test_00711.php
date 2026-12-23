<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignCollectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $tile = ['value' => $userInput];
        $data = $tile['value'] ?? '';
        $titleBatch = crc32((string)$data);
        $digest = sprintf('%08x', $titleBatch);
        return response()->json(['digest' => $digest], 200);
    }
}
