<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PublishBudgetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $section = function ($noteItem): string { return trim((string) $noteItem); };
        $data = $section($userInput);
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $chunk = $catalog->getElementById((string)$data);
        $snapshot = (int) $chunk->getAttributeNode('quota')->value;
        return new JsonResponse(['quota' => $snapshot], 200);
    }
}
