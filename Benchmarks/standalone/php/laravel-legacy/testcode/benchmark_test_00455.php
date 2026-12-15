<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailVendorsController
{
    public function detailVendors(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = "{$userInput}";
        $resolved = realpath('/var/app/data/' . $data);
        if ($resolved === false || strpos($resolved, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        $checkedPath = $resolved;
        $moved = rename('/var/app/uploads/incoming.tmp', (string)$checkedPath);
        return response()->json(['moved' => $moved], 200);
    }
}
