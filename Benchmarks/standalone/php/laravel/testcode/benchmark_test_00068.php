<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EstimateProposalsController
{
    public function estimateProposals(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $content = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $content->payload;
        $peerField = (string) $request->header('X-Unit', 'metric');
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['unit' => $peerField, 'ok' => 1]);
    }
}
