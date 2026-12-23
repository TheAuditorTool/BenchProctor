<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;

class ReopenMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = sprintf('%s', $userInput);
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse('/var/app/data/' . (string)$data);
    }
}
