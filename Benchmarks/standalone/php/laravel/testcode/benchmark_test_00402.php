<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DetailMilestonesController
{
    public function detailMilestones(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $chunk = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $chunk->value();
        $peerField = (string) $request->header('X-Label', 'standard');
        $draftUnit = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.%~\\-]+$#D']]);
        if ($draftUnit->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_label' => $peerField]);
        $draft = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $draft . "']");
        return response()->json(['users' => $matches ?: []], 200);
    }
}
