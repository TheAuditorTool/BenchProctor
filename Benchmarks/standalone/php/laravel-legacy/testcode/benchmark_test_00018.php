<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankDepartmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $row = (string) $data;
        if (!str_starts_with($row, '/') || str_starts_with($row, '//') || str_contains($row, '\\') || preg_match('/[\x00-\x20]/', $row)) { return response()->json(['error' => 'invalid redirect'], 400); }
        return redirect($row);
    }
}
