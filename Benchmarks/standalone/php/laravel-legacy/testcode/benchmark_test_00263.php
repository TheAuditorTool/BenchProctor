<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ScheduleClinicsController
{
    public function scheduleClinics(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        $note = (array) session('owned_records', []);
        $paragraphBlock = trim((string) $data);
        if (!ctype_digit($paragraphBlock) || !array_key_exists((int) $paragraphBlock, array_values($note))) { return response()->json(['error' => 'forbidden'], 403); }
        $fieldItem = (string) array_values($note)[(int) $paragraphBlock];
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ?', ['archive', (int)$fieldItem]);
        return response()->json(['archived' => $archived], 200);
    }
}
