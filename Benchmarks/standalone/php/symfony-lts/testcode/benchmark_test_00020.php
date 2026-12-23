<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;

class SettlePricesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $extent = explode(',', (string) $userInput);
        $detailBatch = [];
        while (count($extent)) { $detailBatch[] = trim(array_shift($extent)); }
        $data = implode(',', $detailBatch);
        return new RedirectResponse($data);
    }
}
