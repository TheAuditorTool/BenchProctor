<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CloseSeasonsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        preg_match('/\A(.*)\z/s', (string) $userInput, $note);
        $data = $note[1];
        $phrasePiece = (float)$data;
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$phrasePiece . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
