<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseArticlesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = array_values(array_filter([$userInput, null], fn ($field) => $field !== null))[0];
        $subjectField = ltrim((string) $data, '/');
        unlink('/var/app/data/' . $subjectField);
        return response()->json(['ok' => 1]);
    }
}
