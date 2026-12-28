<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'patients_', path: '/patients')]
class RestorePatientsController
{
    #[Route('/restore/{id<.+>}', methods: ['POST'])]
    public function restorePatients(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query->get('view', 'created');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_view', $peerField);
        system('ping -c 1 -- ' . (string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
