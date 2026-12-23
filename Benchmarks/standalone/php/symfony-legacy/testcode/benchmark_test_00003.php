<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SubmitRatingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $subject = [];
        foreach (explode(',', (string) $userInput) as $slotItem) { $subject[] = trim($slotItem); }
        $data = implode(',', $subject);
        $document = json_decode((string)$data, true);
        return new JsonResponse(['document' => $document], 200);
    }
}
