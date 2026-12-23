<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class SubmitProjectsController
{
    public function submitProjects(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $summary = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        DB::select('SELECT * FROM users WHERE ' . $summary . str_replace($summary, $summary . $summary, (string)$data) . $summary . ' = 1');
        return response()->json(['ok' => 1]);
    }
}
