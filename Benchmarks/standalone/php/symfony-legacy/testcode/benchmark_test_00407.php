<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class ExtendProposalsController
{
    public function extendProposals(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $data = "{$userInput}";
        $peerField = (string) $request->headers->get('X-Label', 'standard');
        $elementBlock = Validation::createValidator()->validate($peerField, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9 _.\\-]+$#D'])]);
        if (count($elementBlock) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $contentLot = Validation::createValidator()->validate($data, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9 _.\\-]+$#D'])]);
        if (count($contentLot) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('data', (string) $data);
        return new JsonResponse(["label" => $peerField, "committed" => true]);
    }
}
