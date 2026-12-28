<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreDiscountsController
{
    public function restoreDiscounts(Request $request)
    {
        $userInput = $request->getContent();
        [$data] = explode("\0", (string) $userInput, 2);
        return response('<div>' . $data . '</div>')->header('Content-Type', 'text/html');
    }
}
