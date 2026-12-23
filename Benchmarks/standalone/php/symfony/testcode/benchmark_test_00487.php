<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class ApproveDispatchesController
{
    public function approveDispatches(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $segment = ['value' => $userInput];
        $data = $segment['value'] ?? '';
        $detailColumn = '/var/app/data/' . (string)$data;
        if (!is_file($detailColumn) || !is_readable($detailColumn)) { return new JsonResponse(['error' => 'not found'], 404); }
        $excerpt = fopen($detailColumn, 'rb');
        $content = (string) stream_get_contents($excerpt, 65536);
        fclose($excerpt);
        return new JsonResponse(['content' => $content], 200);
    }
}
