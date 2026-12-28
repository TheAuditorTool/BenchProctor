<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileCategoriesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $clauseCard = explode(',', (string) $userInput);
        $portionTile = [];
        while (count($clauseCard)) { $portionTile[] = trim(array_shift($clauseCard)); }
        $data = implode(',', $portionTile);
        json_decode($data, true);
        return response()->json(['ok' => 1]);
    }
}
