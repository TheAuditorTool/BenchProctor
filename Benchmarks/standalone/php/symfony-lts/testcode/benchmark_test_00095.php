<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/memberships/settle', methods: ['POST'])]
class SettleMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $item = [];
        $item[] = (string) $userInput;
        $data = implode('', $item);
        $passageLeaf = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$passageLeaf . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
