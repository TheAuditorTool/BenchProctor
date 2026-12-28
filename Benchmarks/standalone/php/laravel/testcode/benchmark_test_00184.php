<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizeDevicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $passage = function ($recordUnit): string { return trim((string) $recordUnit); };
        $data = $passage($userInput);
        $peerField = (string) $request->query('tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_tag' => $peerField]);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $bindDn = (string) getenv('LDAP_BIND_DN');
        $bindPassword = is_readable('/run/secrets/ldap_bind_password') ? (string) file_get_contents('/run/secrets/ldap_bind_password') : '';
        if ($bindDn === '' || $bindPassword === '') { return response()->json(['error' => 'directory unavailable'], 503); }
        $ldap = ldap_connect(getenv('LDAP_URL') ?: 'ldap://directory:1389');
        ldap_set_option($ldap, LDAP_OPT_PROTOCOL_VERSION, 3);
        if (!ldap_bind($ldap, $bindDn, $bindPassword)) { return response()->json(['error' => 'directory unavailable'], 503); }
        $updated = ldap_mod_replace($ldap, 'uid=' . (string)$data . ',ou=people,dc=example,dc=com', ['description' => ['profile reviewed']]);
        return response()->json(['updated' => $updated], 200);
    }
}
