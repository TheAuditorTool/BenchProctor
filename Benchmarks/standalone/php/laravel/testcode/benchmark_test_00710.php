<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReserveEnrollmentsController
{
    public function reserveEnrollments(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sample = explode(',', (string) $userInput);
        $extentRow = [];
        while (count($sample)) { $extentRow[] = trim(array_shift($sample)); }
        $data = implode(',', $extentRow);
        $peerField = (string) $request->query('scale', '1');
        $peerProcessed = (float)$peerField;
        session(['last_scale' => $peerProcessed]);
        $draft = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $result = eval('return ' . (string)$draft . ';');
        return response()->json(['result' => $result], 200);
    }
}
