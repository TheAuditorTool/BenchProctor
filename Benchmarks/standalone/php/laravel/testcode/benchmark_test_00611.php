<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ShowAgreementsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $subjectGroup = [];
        $lookup = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $subjectGroup);
        $fieldRecord = (string) stream_get_contents($subjectGroup[1]);
        proc_close($lookup);
        return response()->json(['record' => $fieldRecord], 200);
    }
}
