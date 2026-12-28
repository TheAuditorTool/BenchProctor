<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class UpdateStoresController
{
    public function updateStores(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->query->get('tag', 'general');
        $heading = Validation::createValidator()->validate($peerField, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.\\-]+$#D')]);
        if (count($heading) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('last_note', (string) $data);
        return new JsonResponse(["tag" => $peerField, "committed" => true]);
    }
}
