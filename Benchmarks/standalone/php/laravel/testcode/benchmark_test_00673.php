<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CreateInvoicesController
{
    public function createInvoices(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $column = [];
        $column[] = (string) $userInput;
        $data = implode('', $column);
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }
}
