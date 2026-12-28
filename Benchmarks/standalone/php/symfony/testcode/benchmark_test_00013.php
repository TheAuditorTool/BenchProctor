<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class DuplicatePaymentsController
{
    #[Route(path: '/payments/duplicate', name: 'payments_duplicate', methods: ['POST'])]
    public function duplicatePayments(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $draftLeaf) { $parts[] = trim($draftLeaf); }
        $data = implode(',', $parts);
        $peerField = (string) $request->query->get('verbose', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $sectionBlock = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $result = eval('return ' . (string)$sectionBlock . ';');
        return new JsonResponse(['verbose' => $peerParsedBool, 'result' => $result], 200);
    }
}
