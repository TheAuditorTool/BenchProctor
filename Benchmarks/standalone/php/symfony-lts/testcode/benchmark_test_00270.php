<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ExtendVendorsController
{
    #[Route(path: '/vendors/extend', name: 'vendors_extend', methods: ['POST'])]
    public function extendVendors(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $resolved = realpath('/var/app/data/' . $userInput);
        if ($resolved === false || strpos($resolved, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $checkedPath = $resolved;
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse((string)$checkedPath);
    }
}
