<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenGrantsController
{
    public function reopenGrants(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->header('X-Expanded', 'no');
        $extent = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $pageTile = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        error_log('action=' . (string)$pageTile . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['expanded' => $extent, 'ok' => 1]);
    }
}
