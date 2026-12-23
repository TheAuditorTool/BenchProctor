<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class PauseCarriersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $page = [];
        $page[] = (string) $userInput;
        $data = implode('', $page);
        $peerField = (string) $request->headers->get('X-Order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_order', $peerField);
        $recordStrip = Validation::createValidator()->validate($data, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9 _.%\\-]+$#D'])]);
        if (count($recordStrip) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
