<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowAccountsController
{
    public function showAccounts(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $heading = explode(',', $userInput);
        $data = implode(' ', $heading);
        return response('<div>' . $data . '</div>')->header('Content-Type', 'text/html');
    }
}
