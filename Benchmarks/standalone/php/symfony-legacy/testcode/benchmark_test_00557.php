<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ApproveSuppliersController
{
    public function approveSuppliers(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        $column = preg_split('/\s+/', $userInput);
        $data = implode(' ', $column);
        $peerField = (string) $request->query->get('compact', 'yes');
        $panelExtent = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $summary = $request->getSession()->getFlashBag();
        $summary->add('last_note', (string) $data);
        return new JsonResponse(["compact" => $panelExtent, "committed" => true]);
    }
}
