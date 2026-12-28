<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanLessonsController
{
    public function planLessons(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $clause): string => strtoupper($clause[0]), (string) $userInput);
        $detailTile = [];
        $lookup = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $detailTile);
        $record = (string) stream_get_contents($detailTile[1]);
        proc_close($lookup);
        return response()->json(['record' => $record], 200);
    }
}
