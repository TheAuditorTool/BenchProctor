<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SplitProposalsController
{
    public function splitProposals(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $piece = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $piece->payload;
        $peerField = (string) $request->query('ratio', '0.5');
        $draftLine = (float)$peerField;
        $fragment = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        \Illuminate\Support\Facades\Session::flash('verified_notice', (string) $fragment);
        return response()->json(['ratio' => $draftLine, 'ok' => 1]);
    }
}
