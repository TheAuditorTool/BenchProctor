<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'branches_', path: '/branches')]
class ScheduleBranchesController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleBranches(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $reports = new \Redis();
        $reports->connect('cache', 6379);
        $report = json_decode((string) $reports->get('report:' . (int)$data), true);
        if (!is_array($report)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $report['body'] ?? ''], 200);
    }
}
