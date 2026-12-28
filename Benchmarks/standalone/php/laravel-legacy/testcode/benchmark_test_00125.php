<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotifyShiftsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $plan = $catalog->getElementById((string)$data);
        $quota = (int) $plan->getAttributeNode('quota')->value;
        return response()->json(['quota' => $quota], 200);
    }
}
