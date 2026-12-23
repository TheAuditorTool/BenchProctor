<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/vendors/detail', methods: ['POST'])]
class DetailVendorsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sentence = " \t";
        $data = implode("\n", array_map(function (string $passageLine) use ($sentence): string { return rtrim($passageLine, $sentence); }, explode("\n", (string) $userInput)));
        $remark = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($remark->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
