<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleWishlistsController
{
    public function settleWishlists(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $listing = explode(',', (string) $userInput);
        $textPanel = [];
        while (count($listing)) { $textPanel[] = trim(array_shift($listing)); }
        $data = implode(',', $textPanel);
        $extent = realpath('/var/app/data/' . $data);
        if ($extent === false || strpos($extent, '/var/app/data/') !== 0) { return response()->json(['error'=>'forbidden'], 403); }
        return response()->download((string)$extent);
    }
}
