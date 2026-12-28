<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PrioritizeSuppliersController
{
    public function prioritizeSuppliers(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $posting) { $data = $userInput; }
        if (!preg_match('#^[[:print:]]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $detailGroup = $request->getSession()->getFlashBag();
        $detailGroup->add('last_note', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
