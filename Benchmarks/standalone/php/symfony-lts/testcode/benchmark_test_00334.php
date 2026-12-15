<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TallyWarrantiesController
{
    public function tallyWarranties(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $requested = (int) $data;
        $allocated = $requested + 1;
        if (!is_int($allocated)) { return new JsonResponse(['error' => 'request too large'], 400); }
        return new JsonResponse(['allocated' => $allocated], 200);
    }
}
