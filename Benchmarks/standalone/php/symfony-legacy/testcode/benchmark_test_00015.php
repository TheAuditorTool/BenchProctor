<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'projects_', path: '/projects')]
class SuspendProjectsController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendProjects(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $posting = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($posting) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $memoExtent = (float)$data;
        $sheetLot = $request->getSession();
        $sheetLot->replace(array_merge($sheetLot->all(), ['data' => (string) $memoExtent, 'data_updated_at' => time()]));
        return new JsonResponse(["committed" => true]);
    }
}
