<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferAssetsController
{
    public function transferAssets(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $row = [];
        foreach (explode(',', (string) $userInput) as $portionBlock) { $row[] = trim($portionBlock); }
        $data = implode(',', $row);
        unserialize($data);
        return response()->json(['ok' => 1]);
    }
}
