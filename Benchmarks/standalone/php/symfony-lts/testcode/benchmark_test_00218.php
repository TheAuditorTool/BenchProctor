<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'benefits_', path: '/benefits')]
class PinBenefitsController
{
    #[Route('/pin', methods: ['POST'])]
    public function pinBenefits(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $subject);
        $data = $subject[1];
        $rows = (int) $data;
        $sheetColumn = $rows * 8;
        if (!is_int($sheetColumn)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray($sheetColumn);
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
