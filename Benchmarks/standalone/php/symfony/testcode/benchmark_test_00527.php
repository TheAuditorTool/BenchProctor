<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'rosters_', path: '/rosters')]
class ReassignRostersController
{
    #[Route('/reassign', methods: ['POST'])]
    public function reassignRosters(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        if ($request->getSession()->get('role', '') !== 'admin') { return new JsonResponse(['error' => 'forbidden'], 403); }
        $reports = new \Redis();
        $reports->connect('cache', 6379);
        $report = json_decode((string) $reports->get('report:' . (int)$data), true);
        if (!is_array($report)) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $report['body'] ?? ''], 200);
    }
}
