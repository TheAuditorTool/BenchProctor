<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ConfirmPeriodsController
{
    public function confirmPeriods(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $entry = explode(',', $userInput);
        $data = implode(' ', $entry);
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $sheetStack = $catalog->getElementById((string)$data);
        if ($sheetStack !== null) {
            $column = (int) $sheetStack->getAttributeNode('quota')->value;
        } else { return new JsonResponse(['error' => 'unknown plan'], 404); }
        return new JsonResponse(['quota' => $column], 200);
    }
}
