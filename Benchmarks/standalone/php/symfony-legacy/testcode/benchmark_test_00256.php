<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class RankInstallmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $peerField = (string) $request->query->get('ratio', '0.5');
        $card = (float)$peerField;
        $excerptRow = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $block = $request->getSession();
        $block->replace(array_merge($block->all(), ['data' => (string) $excerptRow, 'data_updated_at' => time()]));
        return new JsonResponse(["ratio" => $card, "committed" => true]);
    }
}
