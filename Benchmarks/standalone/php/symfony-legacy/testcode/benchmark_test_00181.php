<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'proposals_', path: '/proposals')]
class SuspendProposalsController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendProposals(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $phrase = explode(',', $userInput);
        $data = implode(' ', $phrase);
        $captionColumn = $request->files->get((string)$data);
        $record = $captionColumn->getClientOriginalName();
        return new JsonResponse(['name' => $record], 200);
    }
}
