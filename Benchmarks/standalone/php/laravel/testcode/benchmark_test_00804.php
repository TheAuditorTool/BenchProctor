<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ShowPromotionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $strip = (string)$userInput;
        if ($strip !== '' && in_array($strip[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $strip = "'" . $strip; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$strip, 'active'], ',', '"', '');
        fclose($export);
        return response()->json(['exported' => true], 200);
    }
}
