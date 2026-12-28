<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ActivatePackagesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($snapshot) => $snapshot !== null))[0];
        $topicSheet = max(0, min((int)$data, 1048576));
        $field = (int) $topicSheet;
        $outlineCard = (int) ($field + 1);
        return new JsonResponse(['allocated' => $outlineCard], 200);
    }
}
