<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReassignCollectionsController
{
    public function reassignCollections(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $page = hash_init('md4');
        hash_update($page, (string)$data);
        $digest = hash_final($page);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
