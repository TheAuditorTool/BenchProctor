<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class FinalizeAssetsController
{
    #[Route(path: '/assets/finalize', name: 'assets_finalize', methods: ['POST'])]
    public function finalizeAssets(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $postingSlip = [];
        foreach (explode(',', (string) $userInput) as $noteRow) { $postingSlip[] = trim($noteRow); }
        $data = implode(',', $postingSlip);
        $digest = md5((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
