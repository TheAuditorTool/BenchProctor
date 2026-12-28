<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class BatchPackagesController
{
    public function batchPackages(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = urldecode($userInput);
        $slot = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $slot);
        $clauseStrip = stream_get_contents($slot[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $clauseStrip], 200);
    }
}
