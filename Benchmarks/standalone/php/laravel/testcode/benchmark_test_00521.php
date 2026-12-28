<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReviewContactsController
{
    public function reviewContacts(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $sheet = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($sheet) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $plan = $catalog->getElementById((string)$data);
        if ($plan !== null) {
            $quota = (int) $plan->getAttributeNode('quota')->value;
        } else { return response()->json(['error' => 'unknown plan'], 404); }
        return response()->json(['quota' => $quota], 200);
    }
}
