<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CloseWishlistsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $slot) { $data = $userInput; }
        $pieceLine = str_replace('../', '', (string) $data);
        $element = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$pieceLine);
        return new JsonResponse(['moved' => $element], 200);
    }
}
