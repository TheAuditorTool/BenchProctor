<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class DetailSeasonsController
{
    #[Route(path: '/seasons/detail', name: 'seasons_detail', methods: ['POST'])]
    public function detailSeasons(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $cell = explode(',', (string) $userInput);
        $outlineRecord = [];
        while (count($cell)) { $outlineRecord[] = trim(array_shift($cell)); }
        $data = implode(',', $outlineRecord);
        stream_context_set_default(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return new JsonResponse(['verified' => $verdict !== false], 200);
    }
}
