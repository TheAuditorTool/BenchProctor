<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PublishPositionsController
{
    #[Route(path: '/positions/publish', name: 'positions_publish', methods: ['POST'])]
    public function publishPositions(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $upload = $request->files->get((string)$data);
        $value = $upload->getClientOriginalName();
        return new JsonResponse(['name' => $value], 200);
    }
}
