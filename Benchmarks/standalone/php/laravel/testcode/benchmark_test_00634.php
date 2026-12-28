<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReconcileReviewsController
{
    public function reconcileReviews(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->header('X-Label', 'standard');
        $tile = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.%\\-]+$#D']]);
        if ($tile->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $paragraphRecord = in_array(strtolower((string)$userInput), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$paragraphRecord . PHP_EOL);
        fclose($stderr);
        return response()->json(['label' => $peerField, 'ok' => 1]);
    }
}
