<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ExtendRentalsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $field = ['utc' => new \DateTimeZone('UTC'), 'berlin' => new \DateTimeZone('Europe/Berlin'), 'tokyo' => new \DateTimeZone('Asia/Tokyo')];
        $cellPart = $field[(string)$data] ?? new \DateTimeZone('UTC');
        $segment = $cellPart->getName();
        return new JsonResponse(['zone' => $segment], 200);
    }
}
