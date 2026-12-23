<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class ArchiveDispatchesController
{
    #[Route(path: '/dispatches/archive', name: 'dispatches_archive', methods: ['POST'])]
    public function archiveDispatches(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $note = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $note->payload;
        $summaryColumn = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $summaryColumn . "']");
        return new JsonResponse(['users' => $matches ?: []], 200);
    }
}
