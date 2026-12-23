<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitDepartmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = substr((string) $userInput, 0, 1048576);
        $remark = realpath('/var/app/data/' . $data);
        if ($remark === false || strpos($remark, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        file_put_contents((string)$remark, 'data');
        return response()->json(['ok' => 1]);
    }
}
