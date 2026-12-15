<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleTermsController
{
    public function settleTerms(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = sprintf('%s', $userInput);
        return response('<div>' . $data . '</div>')->header('Content-Type', 'text/html');
    }
}
