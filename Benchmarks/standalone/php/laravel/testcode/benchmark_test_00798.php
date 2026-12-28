<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeContactsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        $data = (!empty($userInput)) ? $userInput : '';
        return \Illuminate\Support\Facades\Redirect::away((string)$data);
    }
}
