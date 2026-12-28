<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'warranties_', path: '/warranties')]
class RateWarrantiesController
{
    #[Route('/rate', methods: ['POST'])]
    public function rateWarranties(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Verbose', 'no');
        $remark = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $sharedStore = new \Redis();
        $sharedStore->connect('cache', 6379);
        $sharedStore->set('tenant:display_name', (string) $data);
        return new JsonResponse(["verbose" => $remark, "committed" => true]);
    }
}
