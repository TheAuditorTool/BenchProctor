<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AssignTenantsController
{
    public function assignTenants(Request $request)
    {
        $userInput = $request->header('Accept', '');
        [$data] = explode("\0", (string) $userInput, 2);
        return response('<div>' . $data . '</div>')->header('Content-Type', 'text/html');
    }
}
