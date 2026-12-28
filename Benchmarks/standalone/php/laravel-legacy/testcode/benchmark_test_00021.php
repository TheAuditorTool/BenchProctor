<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HoldReviewsController
{
    public function holdReviews(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $block = function ($headingLot): string { return trim((string) $headingLot); };
        $data = $block($userInput);
        $peerField = (string) $request->query('tag', 'general');
        $item = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9_.%]+$#D']]);
        if ($item->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $clause = [];
        $whois = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $clause);
        $record = stream_get_contents($clause[1]);
        proc_close($whois);
        return response()->json(['tag' => $peerField, 'record' => $record], 200);
    }
}
