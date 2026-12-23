<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class UnlockSeasonsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sample = explode(',', (string) $userInput);
        $snapshotItem = [];
        while (count($sample)) { $snapshotItem[] = trim(array_shift($sample)); }
        $data = implode(',', $snapshotItem);
        $peerField = (string) $request->query('scale', '1');
        $peerProcessed = (float)$peerField;
        session(['last_scale' => $peerProcessed]);
        $result = eval('return ' . (string)$data . ';');
        return response()->json(['result' => $result], 200);
    }
}
