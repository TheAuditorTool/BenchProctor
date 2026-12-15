<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PauseDepartmentsController
{
    public function pauseDepartments(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $upload = $request->files->get((string)$data);
        $value = $upload?->getClientOriginalName() ?? '';
        return new JsonResponse(['name' => $value], 200);
    }
}
