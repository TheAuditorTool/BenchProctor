<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class EstimateCreditsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $cell = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $cell['value'];
        $clauseUnit = hash_init('sha256', HASH_HMAC, (string) getenv('DIGEST_KEY'));
        hash_update($clauseUnit, (string)$data);
        $digest = hash_final($clauseUnit);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
