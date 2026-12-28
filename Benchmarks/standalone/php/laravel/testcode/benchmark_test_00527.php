<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ActivatePositionsController
{
    public function activatePositions(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = hex2bin($userInput);
        $peerField = (string) $request->header('X-Banner', '');
        if ($peerField !== '') {
            $peerProcessed = \Parsedown::instance()->setSafeMode(true)->text($peerField);
            return response($peerProcessed)->header('Content-Type', 'text/html');
        }
        return response('<div>' . $data . '</div>')->header('Content-Type', 'text/html');
    }
}
