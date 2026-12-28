<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanPledgesController
{
    public function planPledges(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $remark = ltrim((string) $data, '/');
        $moved = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$remark);
        return response()->json(['moved' => $moved], 200);
    }
}
