<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileReviewsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $draft = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $draft->payload;
        $snapshotGroup = curl_init((string)$data);
        curl_setopt_array($snapshotGroup, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($snapshotGroup);
        $status = curl_getinfo($snapshotGroup, CURLINFO_RESPONSE_CODE);
        return response()->json(['status' => $status], 200);
    }
}
