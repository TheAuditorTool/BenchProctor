<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinCampaignsController
{
    public function pinCampaigns(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $paragraph = \Illuminate\Support\Facades\Http::withoutRedirecting()->timeout(10)->get((string)$data);
        return response()->json(['status' => $paragraph->status()], 200);
    }
}
