<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ReconcileMilestonesController
{
    #[Route(path: '/milestones/reconcile', name: 'milestones_reconcile', methods: ['POST'])]
    public function reconcileMilestones(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = (!empty($userInput)) ? $userInput : '';
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $checkedPath = (string)$data;
        $moved = rename('/var/app/uploads/incoming.tmp', (string)$checkedPath);
        return new JsonResponse(['moved' => $moved], 200);
    }
}
