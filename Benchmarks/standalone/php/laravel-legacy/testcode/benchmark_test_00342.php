<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ShowPromotionsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $cell = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $cell->payload;
        $paragraphBatch = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $headingRow = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $draftLine = $headingRow->post((string)$paragraphBatch, ['json' => ['event' => 'export.ready']]);
        return response()->json(['delivered' => $draftLine->getStatusCode()], 200);
    }
}
