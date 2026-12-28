<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class BatchVendorsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $upload = $request->files->get((string)$data);
        if ($upload !== null) {
            $value = $upload->getClientOriginalName();
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['name' => $value], 200);
    }
}
