<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PrioritizeAllocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $panel = function ($slotCard): string { return trim((string) $slotCard); };
        $data = $panel($userInput);
        $stripLot = hash_init('md4');
        hash_update($stripLot, (string)$data);
        $digest = hash_final($stripLot);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
