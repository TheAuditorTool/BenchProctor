<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/venues/plan', methods: ['POST'])]
class PlanVenuesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($noteGroup) => $noteGroup !== null))[0];
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $data = ['asc' => 'min([3, 1, 2])', 'desc' => 'max([3, 1, 2])', 'name' => "ucfirst('name')", 'created' => "strlen('created')"][(string)$data];
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
