<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailShipmentsController
{
    public function detailShipments(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $chunk = copy('/var/app/data/' . (string)$userInput, '/var/app/archive/' . basename((string)$userInput));
        return response()->json(['archived' => $chunk], 200);
    }
}
