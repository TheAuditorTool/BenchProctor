<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SplitEnrollmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $piece = explode(',', (string) $userInput);
        $draftItem = [];
        while (count($piece)) { $draftItem[] = trim(array_shift($piece)); }
        $data = implode(',', $draftItem);
        $peerField = (string) $request->query->get('scale', '1');
        $clause = (float)$peerField;
        $request->getSession()->set('last_scale', $clause);
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
