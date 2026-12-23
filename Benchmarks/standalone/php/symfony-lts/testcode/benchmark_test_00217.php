<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/ratings/split', methods: ['POST'])]
class SplitRatingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $notice = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $notice['value'];
        $paragraphPart = hash_init('md4');
        hash_update($paragraphPart, (string)$data);
        $digest = hash_final($paragraphPart);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
