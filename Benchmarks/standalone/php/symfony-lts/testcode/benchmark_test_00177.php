<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'accounts_', path: '/accounts')]
class ArchiveAccountsController
{
    #[Route('/archive', methods: ['POST'])]
    public function archiveAccounts(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = base64_decode($userInput);
        $peerField = (string) $request->headers->get('X-Sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return new JsonResponse(["sort" => $peerField, "committed" => true]);
    }
}
