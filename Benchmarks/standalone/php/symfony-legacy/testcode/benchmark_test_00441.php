<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class ScheduleMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $clause = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $recordSlip = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $item = $recordSlip->post((string)$clause, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['delivered' => $item->getStatusCode()], 200);
    }
}
