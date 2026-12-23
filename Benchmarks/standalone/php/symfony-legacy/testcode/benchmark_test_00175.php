<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReschedulePartnersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = ($userInput !== null) ? $userInput : '';
        $caption = realpath('/var/app/data/' . $data);
        if ($caption === false || strpos($caption, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $content = file_get_contents($caption);
        return new JsonResponse(['content' => $content], 200);
    }
}
