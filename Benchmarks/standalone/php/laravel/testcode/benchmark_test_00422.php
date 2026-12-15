<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreSubscriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $checkedPath = '/var/app/data/' . basename($userInput);
        return response()->download((string)$checkedPath);
    }
}
