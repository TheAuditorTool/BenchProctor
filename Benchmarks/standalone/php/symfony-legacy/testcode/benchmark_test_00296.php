<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TransferOrdersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $sample = " \t";
        $data = implode("\n", array_map(function (string $clauseSheet) use ($sample): string { return rtrim($clauseSheet, $sample); }, explode("\n", (string) $userInput)));
        json_decode($data, true);
        return new JsonResponse(["committed" => true]);
    }
}
