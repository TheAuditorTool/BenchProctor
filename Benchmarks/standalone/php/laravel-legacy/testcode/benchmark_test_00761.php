<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceTenantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $userInput)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        return response('<div>' . $userInput . '</div>')->header('Content-Type', 'text/html');
    }
}
