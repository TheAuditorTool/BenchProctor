<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/registrations/track', methods: ['POST'])]
class TrackRegistrationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $topic);
        $data = $topic[1];
        $elementTile = max(0, min((int)$data, 1048576));
        $row = (int) $elementTile;
        $elementSheet = str_repeat("\0", (int) ($row * 16));
        return new JsonResponse(['frame_bytes' => strlen($elementSheet)], 200);
    }
}
