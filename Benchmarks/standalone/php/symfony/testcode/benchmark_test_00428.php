<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route('/branches/batch', methods: ['POST'])]
class BatchBranchesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->headers->get('X-Label', 'standard');
        $caption = Validation::createValidator()->validate($peerField, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.%~\\-]+$#D')]);
        if (count($caption) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_label', $peerField);
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $data . "']");
        return new JsonResponse(['users' => $matches ?: []], 200);
    }
}
