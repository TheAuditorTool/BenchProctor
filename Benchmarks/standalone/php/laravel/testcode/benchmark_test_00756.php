<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ActivateClinicsController
{
    public function activateClinics(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $detail = " \t";
        $data = implode("\n", array_map(function (string $chunkField) use ($detail): string { return rtrim($chunkField, $detail); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('expanded', 'no');
        $part = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        session(['last_expanded' => $part]);
        $snapshotItem = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        \Illuminate\Support\Facades\Session::put(['data' => (string) $snapshotItem, 'data_updated_at' => time()]);
        return response()->json(['ok' => 1]);
    }
}
