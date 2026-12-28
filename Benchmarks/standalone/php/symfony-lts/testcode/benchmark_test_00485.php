<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class MergeGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = hex2bin($userInput);
        $peerField = (string) $request->query->get('region', 'north');
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $fieldPiece = Validation::createValidator()->validate($data, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9 _.%\\-]+$#D'])]);
        if (count($fieldPiece) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["region" => $peerField, "committed" => true]);
    }
}
