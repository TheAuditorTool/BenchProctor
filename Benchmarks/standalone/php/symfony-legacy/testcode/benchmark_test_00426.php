<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'bids_', path: '/bids')]
class SettleBidsController
{
    #[Route('/settle', methods: ['POST'])]
    public function settleBids(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $title = [];
        $title[] = (string) $userInput;
        $data = implode('', $title);
        $extentRecord = new \phpseclib3\Crypt\Hash('md5');
        $digest = bin2hex($extentRecord->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
