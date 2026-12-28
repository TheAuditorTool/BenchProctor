<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ConfirmCategoriesController
{
    public function confirmCategories(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $columnUnit = realpath('/var/app/data/' . $data);
        if ($columnUnit === false || strpos($columnUnit, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse((string)$columnUnit);
    }
}
