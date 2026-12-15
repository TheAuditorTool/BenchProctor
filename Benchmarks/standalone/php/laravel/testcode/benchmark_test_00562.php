<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DuplicateLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        return response()->download('/var/app/data/' . (string)$userInput);
    }
}
