<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class EstimateWarehousesController
{
    public function estimateWarehouses(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = str_replace("\0", '', $userInput);
        $zones = ['utc' => new \DateTimeZone('UTC'), 'berlin' => new \DateTimeZone('Europe/Berlin'), 'tokyo' => new \DateTimeZone('Asia/Tokyo')];
        $zone = $zones[(string)$data] ?? null;
        if ($zone !== null) {
            $zoneName = $zone->getName();
        } else { return response()->json(["error" => "not found"], 404); }
        return response()->json(['zone' => $zoneName], 200);
    }
}
