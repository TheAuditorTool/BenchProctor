<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class MergePurchasesController
{
    #[Route(path: '/purchases/merge', name: 'purchases_merge', methods: ['POST'])]
    public function mergePurchases(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query->get('scale', '1');
        $element = (float)$peerField;
        $request->getSession()->set('last_scale', $element);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $noticeExtent = ['asc' => 'sort_asc', 'desc' => 'sort_desc', 'name' => 'by_name', 'created' => 'by_date'];
        $result = $noticeExtent[(string)$data] ?? 'noop';
        return new JsonResponse(['result' => $result], 200);
    }
}
