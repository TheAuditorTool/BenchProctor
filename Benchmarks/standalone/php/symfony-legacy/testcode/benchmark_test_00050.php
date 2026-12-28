<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ArchivePromotionsController
{
    public function archivePromotions(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        if (!in_array((string)$userInput, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $sentence = '/var/app/data/' . $userInput;
        $contentField = copy((string)$sentence, '/var/app/archive/' . basename((string)$sentence));
        return new JsonResponse(['archived' => $contentField], 200);
    }
}
