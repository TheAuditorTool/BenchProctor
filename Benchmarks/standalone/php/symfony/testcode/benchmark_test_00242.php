<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class TrackCategoriesController
{
    public function trackCategories(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $note = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $note['value'];
        $peerField = (string) $request->headers->get('X-Unit', 'metric');
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_unit', $peerField);
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('last_note', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
