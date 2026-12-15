<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcilePortfoliosController
{
    public function reconcilePortfolios(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $data = vsprintf('%1$s', [$userInput]);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$data);
        return response()->json(['ok' => 1]);
    }
}
