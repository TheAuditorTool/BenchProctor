<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class SettleRatingsController
{
    public function settleRatings(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $content = realpath('/var/app/data/' . $data);
        if ($content === false || strpos($content, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        file_put_contents((string)$content, 'data');
        return new JsonResponse(["committed" => true]);
    }
}
