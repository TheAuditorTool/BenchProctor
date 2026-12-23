<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'branches_', path: '/branches')]
class SubmitBranchesController
{
    #[Route('/submit', methods: ['POST'])]
    public function submitBranches(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $subject = (int) $data;
        $panelField = (int) ($subject + 1);
        return new JsonResponse(['allocated' => $panelField], 200);
    }
}
