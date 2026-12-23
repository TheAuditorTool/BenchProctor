<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmTenantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $field = realpath('/var/app/data/' . $userInput);
        if ($field === false || strpos($field, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        $entryStack = copy((string)$field, '/var/app/archive/' . basename((string)$field));
        return response()->json(['archived' => $entryStack], 200);
    }
}
