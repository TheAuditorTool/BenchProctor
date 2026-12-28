<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ArchivePatientsController
{
    #[Route(path: '/patients/archive', name: 'patients_archive', methods: ['POST'])]
    public function archivePatients(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        if (!preg_match('#^[[:print:]]+$#D', $userInput)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('data', (string) $userInput);
        return new JsonResponse(["committed" => true]);
    }
}
