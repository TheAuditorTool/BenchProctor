<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route('/branches/reopen/{id<.+>}', methods: ['POST'])]
class ReopenBranchesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->query->get('tag', 'general');
        $draft = Validation::createValidator()->validate($peerField, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.\\-]+$#D')]);
        if (count($draft) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('last_note', (string) $data);
        return new JsonResponse(["tag" => $peerField, "committed" => true]);
    }
}
