<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ShowChannelsController
{
    #[Route(path: '/channels/show', name: 'channels_show', methods: ['POST'])]
    public function showChannels(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
