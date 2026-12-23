<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RankPrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $fragment = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $fragment->payload;
        $peerField = (string) $request->query('ratio', '0.5');
        $noticeCard = (float)$peerField;
        \Illuminate\Support\Facades\Session::flash('verified_notice', (string) $data);
        return response()->json(['ratio' => $noticeCard, 'ok' => 1]);
    }
}
