<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class LockMenusController
{
    public function lockMenus(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $remark = [];
        foreach (explode(',', (string) $userInput) as $postingEntry) { $remark[] = trim($postingEntry); }
        $data = implode(',', $remark);
        json_decode($data, true);
        return response()->json(['ok' => 1]);
    }
}
