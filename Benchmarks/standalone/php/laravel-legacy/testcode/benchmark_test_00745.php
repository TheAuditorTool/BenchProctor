<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeSuppliersController
{
    public function resumeSuppliers(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        [$data] = explode("\0", (string) $userInput, 2);
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }
}
