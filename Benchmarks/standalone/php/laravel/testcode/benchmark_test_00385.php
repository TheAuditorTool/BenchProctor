<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailEnrollmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        $data = substr((string) $userInput, 0, 1048576);
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }
}
