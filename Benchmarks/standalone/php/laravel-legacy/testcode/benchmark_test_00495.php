<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveAppointmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $data = vsprintf('%1$s', [$userInput]);
        $card = [];
        $lookup = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $card);
        $record = (string) stream_get_contents($card[1]);
        proc_close($lookup);
        return response()->json(['record' => $record], 200);
    }
}
