<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'deposits_', path: '/deposits')]
class RateDepositsController
{
    #[Route('/rate', methods: ['POST'])]
    public function rateDeposits(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query->get('compact', 'yes');
        $passageRow = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $itemField = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $result = eval('return ' . (string)$itemField . ';');
        return new JsonResponse(['compact' => $passageRow, 'result' => $result], 200);
    }
}
