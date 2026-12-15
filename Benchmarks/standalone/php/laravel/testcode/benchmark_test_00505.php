<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FinalizeStoresController
{
    public function finalizeStores(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        return response('', 302)->header('Location', (string)$userInput);
    }
}
