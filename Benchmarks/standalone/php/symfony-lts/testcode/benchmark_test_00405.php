<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class BatchTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sentence = preg_split('/\s+/', $userInput);
        $data = implode(' ', $sentence);
        $peerField = (string) $request->headers->get('X-Order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_order', $peerField);
        $stripRow = [];
        $excerpt = proc_open([PHP_BINARY, '-r', (string)$data], [1 => ['pipe', 'w']], $stripRow);
        $result = stream_get_contents($stripRow[1]);
        proc_close($excerpt);
        return new JsonResponse(['result' => $result], 200);
    }
}
