<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class MergeStoresController
{
    #[Route(path: '/stores/merge', name: 'stores_merge', methods: ['POST'])]
    public function mergeStores(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $memo = function ($rowPart): string { return trim((string) $rowPart); };
        $data = $memo($userInput);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $subject = new \Redis();
        $subject->connect('cache', 6379);
        $subject->set('tenant:display_name', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
