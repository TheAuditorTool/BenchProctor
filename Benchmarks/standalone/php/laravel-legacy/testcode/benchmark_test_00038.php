<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ApproveCategoriesController
{
    public function approveCategories(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = array_values(array_filter([$userInput, null], fn ($posting) => $posting !== null))[0];
        $outlineStrip = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $cell = $outlineStrip[(string) $data] ?? 'https://api.corp.lan/health';
        $remark = stream_socket_client('udp://' . parse_url((string)$cell, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $summaryUnit = $remark !== false && fwrite($remark, 'export.ready:1|c') !== false;
        return response()->json(['sent' => $summaryUnit], 200);
    }
}
