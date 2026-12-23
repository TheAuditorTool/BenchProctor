<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RateCouponsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $detail = " \t";
        $data = implode("\n", array_map(function (string $cardRow) use ($detail): string { return rtrim($cardRow, $detail); }, explode("\n", (string) $userInput)));
        $field = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\#%]+$#D']]);
        if ($field->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [(string)$data, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['exported' => true], 200);
    }
}
