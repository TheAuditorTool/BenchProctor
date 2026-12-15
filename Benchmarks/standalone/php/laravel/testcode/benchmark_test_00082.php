<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UpdateMilestonesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ? AND owner = ?', ['archive', (int)$data, (string) session('user', '')]);
        return response()->json(['archived' => $archived], 200);
    }
}
