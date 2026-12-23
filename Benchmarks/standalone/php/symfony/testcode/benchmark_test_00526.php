<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ExtendVouchersController
{
    #[Route(path: '/vouchers/extend', name: 'vouchers_extend', methods: ['POST'])]
    public function extendVouchers(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $record = " \t";
        $data = implode("\n", array_map(function (string $contentUnit) use ($record): string { return rtrim($contentUnit, $record); }, explode("\n", (string) $userInput)));
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}
