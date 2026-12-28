<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileAssetsController
{
    public function reconcileAssets(Request $request)
    {
        $userInput = $request->getContent();
        $data = vsprintf('%1$s', [$userInput]);
        return response('', 302)->header('Location', (string)$data);
    }
}
