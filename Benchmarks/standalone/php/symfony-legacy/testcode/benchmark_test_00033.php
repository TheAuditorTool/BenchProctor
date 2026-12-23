<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'assets_', path: '/assets')]
class RestoreAssetsController
{
    #[Route('/restore', methods: ['POST'])]
    public function restoreAssets(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $sentence = (int) $data;
        $slotField = new \SplFixedArray((int) ($sentence * 8));
        return new JsonResponse(['slots' => $slotField->getSize()], 200);
    }
}
