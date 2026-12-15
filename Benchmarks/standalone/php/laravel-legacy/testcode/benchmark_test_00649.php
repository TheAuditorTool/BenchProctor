<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PlanDepartmentsController
{
    public function planDepartments(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $lookup = function () use ($data) {
            passthru('whois -- ' . (string)$data);
        };
        return response()->stream($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
