<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleArticlesController
{
    public function settleArticles(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $page = ['value' => $userInput];
        $data = $page['value'] ?? '';
        unlink('/var/app/data/' . $data);
        return response()->json(['ok' => 1]);
    }
}
