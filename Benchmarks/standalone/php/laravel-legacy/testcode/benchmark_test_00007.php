<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitSubscriptionsController
{
    public function splitSubscriptions(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = substr((string) $userInput, 0, 1048576);
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $plan = $catalog->getElementById((string)$data);
        if ($plan === null) { return response()->json(['error' => 'unknown plan'], 404); }
        $quota = (int) $plan->getAttributeNode('quota')->value;
        return response()->json(['quota' => $quota], 200);
    }
}
