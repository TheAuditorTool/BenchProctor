<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowSurveysController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        $subject = " \t";
        $data = implode("\n", array_map(function (string $snapshotExtent) use ($subject): string { return rtrim($snapshotExtent, $subject); }, explode("\n", (string) $userInput)));
        $ledger = new \GuzzleHttp\Client(['verify' => true, 'timeout' => 10]);
        $status = $ledger->get('https://ledger.corp.lan/v1/lookup', ['query' => ['ref' => (string)$data]])->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
