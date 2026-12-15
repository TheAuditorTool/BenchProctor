<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeLeasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $checkedPath = '/var/app/data/' . basename($data);
        $archived = copy((string)$checkedPath, '/var/app/archive/' . basename((string)$checkedPath));
        return response()->json(['archived' => $archived], 200);
    }
}
