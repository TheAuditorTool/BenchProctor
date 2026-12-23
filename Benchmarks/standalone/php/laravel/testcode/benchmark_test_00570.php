<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenTicketsController
{
    public function reopenTickets(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $section = " \t";
        $data = implode("\n", array_map(function (string $subjectExtent) use ($section): string { return rtrim($subjectExtent, $section); }, explode("\n", (string) $userInput)));
        $item = get_headers((string)$data, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return response()->json(['reachable' => $item !== false], 200);
    }
}
