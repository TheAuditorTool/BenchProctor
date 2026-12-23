<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeProposalsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $piece = [];
        $piece[] = (string) $userInput;
        $data = implode('', $piece);
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $plan = $catalog->getElementById((string)$data);
        if ($plan !== null) {
            $quota = (int) $plan->getAttributeNode('quota')->value;
        } else { return response()->json(['error' => 'unknown plan'], 404); }
        return response()->json(['quota' => $quota], 200);
    }
}
