<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ScheduleTicketsController
{
    public function scheduleTickets(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $strip = " \t";
        $data = implode("\n", array_map(function (string $topicBatch) use ($strip): string { return rtrim($topicBatch, $strip); }, explode("\n", (string) $userInput)));
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $plan = $catalog->getElementById((string)$data);
        if ($plan === null) { return response()->json(['error' => 'unknown plan'], 404); }
        $quota = (int) $plan->getAttributeNode('quota')->value;
        return response()->json(['quota' => $quota], 200);
    }
}
