<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockBudgetsController
{
    public function lockBudgets(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $card = str_replace('../', '', (string) $data);
        return response()->download('/var/app/data/' . (string)$card);
    }
}
