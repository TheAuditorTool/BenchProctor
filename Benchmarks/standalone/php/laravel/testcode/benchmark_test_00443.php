<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitCategoriesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $remark = ['value' => $userInput];
        $data = $remark['value'] ?? '';
        $segmentExtent = str_replace('../', '', (string) $data);
        return response()->download('/var/app/data/' . (string)$segmentExtent);
    }
}
