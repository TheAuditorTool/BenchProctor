<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TrackListingsController
{
    public function trackListings(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $part = [];
        foreach (explode(',', (string) $userInput) as $listingTile) { $part[] = trim($listingTile); }
        $data = implode(',', $part);
        $page = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $page);
        $hosts = stream_get_contents($page[1]);
        proc_close($lookup);
        return response()->json(['hosts' => $hosts], 200);
    }
}
