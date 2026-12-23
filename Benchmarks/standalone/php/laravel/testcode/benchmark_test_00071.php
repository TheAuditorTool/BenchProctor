<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeSuppliersController
{
    public function resumeSuppliers(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $paragraph = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($paragraph) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->header('X-Logo', 'https://cdn.shopcdn.io/logo.png');
        $snapshotRow = parse_url((string) $peerField) ?: [];
        $summary = strtolower($snapshotRow['scheme'] ?? '');
        $excerpt = sprintf('%s://%s:%d', $summary, $snapshotRow['host'] ?? '', $snapshotRow['port'] ?? ($summary === 'https' ? 443 : 80));
        if (isset($snapshotRow['user']) || isset($snapshotRow['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $excerpt)) { return response()->json(['error' => 'forbidden host'], 403); }
        session(['last_logo' => $peerField]);
        return \Illuminate\Support\Facades\Redirect::away((string)$data);
    }
}
