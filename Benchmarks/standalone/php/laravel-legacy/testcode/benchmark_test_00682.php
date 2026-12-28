<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ApproveMembershipsController
{
    public function approveMemberships(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $remark = explode(',', (string) $userInput);
        $postingBatch = [];
        while (count($remark)) { $postingBatch[] = trim(array_shift($remark)); }
        $data = implode(',', $postingBatch);
        $content = file_get_contents('/var/app/data/' . (string)$data);
        return response()->json(['content' => $content], 200);
    }
}
