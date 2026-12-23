<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizePledgesController
{
    public function summarizePledges(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $title = function ($blockLot): string { return trim((string) $blockLot); };
        $data = $title($userInput);
        $zones = ['utc' => new \DateTimeZone('UTC'), 'berlin' => new \DateTimeZone('Europe/Berlin'), 'tokyo' => new \DateTimeZone('Asia/Tokyo')];
        $zone = $zones[(string)$data] ?? null;
        if ($zone !== null) {
            $zoneName = $zone->getName();
        } else { return response()->json(["error" => "not found"], 404); }
        return response()->json(['zone' => $zoneName], 200);
    }
}
