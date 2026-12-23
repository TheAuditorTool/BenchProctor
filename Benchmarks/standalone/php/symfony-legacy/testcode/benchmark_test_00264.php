<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class MergeVenuesController
{
    public function mergeVenues(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $peerField = (string) $request->query->get('ratio', '0.5');
        $card = (float)$peerField;
        $entryBlock = $request->getSession();
        $entryBlock->replace(array_merge($entryBlock->all(), ['data' => (string) $data, 'data_updated_at' => time()]));
        return new JsonResponse(["ratio" => $card, "committed" => true]);
    }
}
