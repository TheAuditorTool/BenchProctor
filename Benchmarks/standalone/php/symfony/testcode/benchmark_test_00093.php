<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'shifts_', path: '/shifts')]
class ArchiveShiftsController
{
    #[Route('/archive', methods: ['POST'])]
    public function archiveShifts(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $postingItem = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $postingItem['value'];
        $peerField = (string) $request->headers->get('X-Unit', 'metric');
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_unit', $peerField);
        $memoColumn = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('last_note', (string) $memoColumn);
        return new JsonResponse(["committed" => true]);
    }
}
