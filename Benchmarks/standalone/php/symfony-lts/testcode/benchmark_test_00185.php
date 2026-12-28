<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class UpdatePlansController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        $data = str_replace("\0", '', $userInput);
        $paragraph = (int) $data;
        $noticeField = (int) ($paragraph + 1);
        return new JsonResponse(['allocated' => $noticeField], 200);
    }
}
