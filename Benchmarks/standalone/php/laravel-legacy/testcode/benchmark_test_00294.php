<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UpdatePartnersController
{
    public function updatePartners(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return response()->json(['error' => 'forbidden'], 403); }
        $entry = '/var/app/data/' . $data;
        file_put_contents((string)$entry, 'data');
        return response()->json(['ok' => 1]);
    }
}
